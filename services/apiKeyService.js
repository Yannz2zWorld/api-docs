'use strict';
// API key user buat endpoint Premium.
// Key buatan dev (Dev Panel) disimpan atas nama akun developer (issued_by terisi), rank & masa berlakunya ikut key itu sendiri.
// Dicocokin lewat hash SHA-256. Isinya juga disimpan terenkripsi (AES-256-GCM, AUTH_SECRET)
// biar bisa ditampilin lagi di Home & Docs. Key lama tanpa versi terenkripsi tetap jalan,
// cuma nggak bisa ditampilin.
const crypto = require('crypto');
const { query } = require('../lib/db');

// format: zeroapikey- + 15 huruf/angka acak. Key lama yannz_live_... masih jalan (dicek lewat hash).
const KEY_PREFIX = 'zeroapikey-';
const KEY_RANDOM_LENGTH = 15;
const KEY_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
// masa berlaku key buatan dev: 0 sampai 1000 hari, atau permanen
const DEV_KEY_MAXIMUM_DAYS = 1000;

function hashKey(plainKey) {
  return crypto.createHash('sha256').update(String(plainKey)).digest('hex');
}

function makeEncryptionKey() {
  return crypto.createHash('sha256').update('api-key:' + (process.env.AUTH_SECRET || '')).digest();
}

function encryptKey(plainKey) {
  const initialVector = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', makeEncryptionKey(), initialVector);
  const encryptedData = Buffer.concat([cipher.update(plainKey, 'utf8'), cipher.final()]);
  return [initialVector, cipher.getAuthTag(), encryptedData].map((part) => part.toString('base64url')).join('.');
}

function decryptKey(encryptedText) {
  if (!encryptedText) return null;
  try {
    const [initialVector, authTag, encryptedData] = encryptedText.split('.').map((part) => Buffer.from(part, 'base64url'));
    const decipher = crypto.createDecipheriv('aes-256-gcm', makeEncryptionKey(), initialVector);
    decipher.setAuthTag(authTag);
    return Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8');
  } catch {
    return null; // AUTH_SECRET keganti, user tinggal bikin ulang
  }
}

function makeRandomKey() {
  let randomPart = '';
  for (let letterIndex = 0; letterIndex < KEY_RANDOM_LENGTH; letterIndex++) randomPart += KEY_LETTERS[crypto.randomInt(KEY_LETTERS.length)];
  return KEY_PREFIX + randomPart;
}

// key aktif user (bukan key buatan dev). plainKey null kalau key-nya dari sebelum migrasi 028
async function readActiveKey(userId) {
  const [keyRow] = await query(
    `SELECT id, key_prefix, key_encrypted, created_at, last_used_at FROM api_keys
      WHERE user_id = $1 AND status = 'active' AND issued_by IS NULL ORDER BY created_at DESC LIMIT 1`,
    [userId]
  );
  if (!keyRow) return null;
  return { prefix: keyRow.key_prefix, plainKey: decryptKey(keyRow.key_encrypted), createdAt: keyRow.created_at, lastUsedAt: keyRow.last_used_at };
}

// cabut key lama, bikin baru, balikin isinya. Key buatan dev nggak ikut dicabut.
async function makeNewKey(userId) {
  const plainKey = makeRandomKey();
  await query(`UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE user_id = $1 AND status = 'active' AND issued_by IS NULL`, [userId]);
  await query(
    'INSERT INTO api_keys (user_id, name, key_hash, key_prefix, key_encrypted) VALUES ($1, $2, $3, $4, $5)',
    [userId, 'Utama', hashKey(plainKey), plainKey.slice(0, KEY_PREFIX.length + 4), encryptKey(plainKey)]
  );
  return plainKey;
}

// cari pemilik key -> { keyId, keyTier, userId, email, tier, tierExpiresAt, permanentTier, userStatus } atau null.
// keyTier terisi = key buatan dev, rank & jatahnya ikut key itu.
async function findKeyOwner(plainKey) {
  if (!plainKey || String(plainKey).length > 200) return null;
  const [ownerRow] = await query(
    `SELECT api_keys.id AS key_id, api_keys.tier AS key_tier, users.id AS user_id, users.email, users.tier, users.tier_expires_at, users.permanent_tier, users.status AS user_status
       FROM api_keys JOIN users ON users.id = api_keys.user_id
      WHERE api_keys.key_hash = $1 AND api_keys.status = 'active'
        AND ((to_jsonb(api_keys.*) ->> 'expires_at') IS NULL OR (to_jsonb(api_keys.*) ->> 'expires_at')::timestamptz > NOW())`,
    [hashKey(plainKey)]
  );
  if (!ownerRow) return null;
  query('UPDATE api_keys SET last_used_at = NOW() WHERE id = $1', [ownerRow.key_id]).catch(() => {});
  return { keyId: ownerRow.key_id, keyTier: ownerRow.key_tier, userId: ownerRow.user_id, email: ownerRow.email, tier: ownerRow.tier, tierExpiresAt: ownerRow.tier_expires_at,
    permanentTier: ownerRow.permanent_tier, userStatus: ownerRow.user_status
  };
}

// key yang udah dicabut tetap nyimpen hash-nya, jadi isi key yang sama nggak bisa dipakai lagi.
// Hash key yang udah dicabut diganti penanda biar isinya bisa dipakai ulang. Riwayatnya tetap ada.
async function releaseRevokedKey(plainKey) {
  await query(
    `UPDATE api_keys SET key_hash = 'revoked:' || id::text WHERE key_hash = $1 AND status = 'revoked'`,
    [hashKey(plainKey)]
  );
}

// apikey tulisan user sendiri. Key baru dimasukin dulu, baru key lama dicabut,
// jadi kalau ternyata udah dipakai orang lain key lama nggak ikut hilang.
const CUSTOM_KEY_PATTERN = /^[A-Za-z0-9_-]{8,40}$/;
async function setCustomKey(userId, plainKey) {
  let insertedRows;
  await releaseRevokedKey(plainKey);
  try {
    insertedRows = await query(
      'INSERT INTO api_keys (user_id, name, key_hash, key_prefix, key_encrypted) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [userId, 'Custom', hashKey(plainKey), plainKey.slice(0, 8), encryptKey(plainKey)]
    );
  } catch (error) {
    if (error.code === '23505') throw Object.assign(new Error('Key udah dipakai.'), { code: 'KEY_TAKEN' });
    throw error;
  }
  await query(
    `UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE user_id = $1 AND status = 'active' AND issued_by IS NULL AND id <> $2`,
    [userId, insertedRows[0].id]
  );
  return plainKey;
}

// ---------- Key buatan dev ----------
// durationDays null = permanen. 0 = langsung nggak berlaku. plainKey kosong = dibikinin acak.
async function makeDevKey(ownerId, devKeyInput) {
  const plainKey = devKeyInput.plainKey || makeRandomKey();
  await releaseRevokedKey(plainKey);
  try {
    await query(
      `INSERT INTO api_keys (user_id, name, key_hash, key_prefix, key_encrypted, custom, tier, expires_at, issued_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, CASE WHEN $8::int IS NULL THEN NULL ELSE NOW() + make_interval(days => $8::int) END, $1)`,
      [ownerId, devKeyInput.note || 'Dev', hashKey(plainKey), plainKey.slice(0, 8), encryptKey(plainKey), Boolean(devKeyInput.plainKey),
        devKeyInput.tier, devKeyInput.durationDays]
    );
  } catch (error) {
    if (error.code === '23505') throw Object.assign(new Error('Key udah dipakai.'), { code: 'KEY_TAKEN' });
    throw error;
  }
  return plainKey;
}

// semua key buatan dev yang belum dicabut (yang udah habis masa berlakunya juga ikut, ditandai expired)
async function listDevKeys() {
  const keyRows = await query(
    `SELECT api_keys.id, api_keys.name, api_keys.key_encrypted, api_keys.key_prefix, api_keys.custom, api_keys.tier, api_keys.expires_at,
            api_keys.created_at, api_keys.last_used_at, COALESCE(key_quota_counters.request_count, 0) AS usage_today
       FROM api_keys
       LEFT JOIN key_quota_counters ON key_quota_counters.api_key_id = api_keys.id
        AND key_quota_counters.usage_date = timezone('Asia/Jakarta', NOW())::date
      WHERE api_keys.issued_by IS NOT NULL AND api_keys.status = 'active' AND api_keys.tier IS NOT NULL
      ORDER BY api_keys.created_at DESC LIMIT 200`
  );
  return keyRows.map((keyRow) => ({
    id: keyRow.id, note: keyRow.name, plainKey: decryptKey(keyRow.key_encrypted), prefix: keyRow.key_prefix, custom: keyRow.custom,
    tier: keyRow.tier, expiresAt: keyRow.expires_at, expired: Boolean(keyRow.expires_at && new Date(keyRow.expires_at) <= new Date()),
    createdAt: keyRow.created_at, lastUsedAt: keyRow.last_used_at, usageToday: keyRow.usage_today
  }));
}

// atur ulang masa berlaku, dihitung dari sekarang. durationDays null = permanen. false kalau key-nya nggak ketemu.
async function changeDevKeyDuration(keyId, durationDays) {
  const changedRows = await query(
    `UPDATE api_keys SET expires_at = CASE WHEN $2::int IS NULL THEN NULL ELSE NOW() + make_interval(days => $2::int) END
      WHERE id = $1 AND issued_by IS NOT NULL AND status = 'active' RETURNING id`,
    [keyId, durationDays]
  );
  return changedRows.length > 0;
}

async function revokeDevKey(keyId) {
  const revokedRows = await query(
    `UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE id = $1 AND issued_by IS NOT NULL AND status = 'active' RETURNING id`,
    [keyId]
  );
  return revokedRows.length > 0;
}

module.exports = {
  readActiveKey, makeNewKey, findKeyOwner, setCustomKey, CUSTOM_KEY_PATTERN,
  makeDevKey, listDevKeys, changeDevKeyDuration, revokeDevKey, DEV_KEY_MAXIMUM_DAYS
};
