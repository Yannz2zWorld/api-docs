'use strict';
// API key user buat endpoint Premium.
// Dicocokin lewat hash SHA-256. Isinya juga disimpan terenkripsi (AES-256-GCM, AUTH_SECRET)
// biar bisa ditampilin lagi di Home & Docs. Key lama tanpa versi terenkripsi tetap jalan,
// cuma nggak bisa ditampilin.
const crypto = require('crypto');
const { query } = require('../lib/db');

// format: zeroapikey- + 15 huruf/angka acak. Key lama yannz_live_... masih jalan (dicek lewat hash).
const KEY_PREFIX = 'zeroapikey-';
const KEY_RANDOM_LENGTH = 15;
const KEY_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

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

// key aktif user. plainKey null kalau key-nya dari sebelum migrasi 028
async function readActiveKey(userId) {
  const [keyRow] = await query(
    `SELECT id, key_prefix, key_encrypted, created_at, last_used_at FROM api_keys
      WHERE user_id = $1 AND status = 'active' ORDER BY created_at DESC LIMIT 1`,
    [userId]
  );
  if (!keyRow) return null;
  return { prefix: keyRow.key_prefix, plainKey: decryptKey(keyRow.key_encrypted), createdAt: keyRow.created_at, lastUsedAt: keyRow.last_used_at };
}

// cabut key lama, bikin baru, balikin isinya
async function makeNewKey(userId) {
  let randomPart = '';
  for (let letterIndex = 0; letterIndex < KEY_RANDOM_LENGTH; letterIndex++) randomPart += KEY_LETTERS[crypto.randomInt(KEY_LETTERS.length)];
  const plainKey = KEY_PREFIX + randomPart;
  await query(`UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE user_id = $1 AND status = 'active'`, [userId]);
  await query(
    'INSERT INTO api_keys (user_id, name, key_hash, key_prefix, key_encrypted) VALUES ($1, $2, $3, $4, $5)',
    [userId, 'Utama', hashKey(plainKey), plainKey.slice(0, KEY_PREFIX.length + 4), encryptKey(plainKey)]
  );
  return plainKey;
}

// cari pemilik key -> { userId, email, tier, tierExpiresAt, permanentTier, userStatus } atau null
async function findKeyOwner(plainKey) {
  if (!plainKey || String(plainKey).length > 200) return null;
  const [ownerRow] = await query(
    `SELECT api_keys.id AS key_id, users.id AS user_id, users.email, users.tier, users.tier_expires_at, users.permanent_tier, users.status AS user_status
       FROM api_keys JOIN users ON users.id = api_keys.user_id
      WHERE api_keys.key_hash = $1 AND api_keys.status = 'active'
        AND ((to_jsonb(api_keys.*) ->> 'expires_at') IS NULL OR (to_jsonb(api_keys.*) ->> 'expires_at')::timestamptz > NOW())`,
    [hashKey(plainKey)]
  );
  if (!ownerRow) return null;
  query('UPDATE api_keys SET last_used_at = NOW() WHERE id = $1', [ownerRow.key_id]).catch(() => {});
  return { userId: ownerRow.user_id, email: ownerRow.email, tier: ownerRow.tier, tierExpiresAt: ownerRow.tier_expires_at,
    permanentTier: ownerRow.permanent_tier, userStatus: ownerRow.user_status
  };
}

// apikey tulisan user sendiri. Key baru dimasukin dulu, baru key lama dicabut,
// jadi kalau ternyata udah dipakai orang lain key lama nggak ikut hilang.
const CUSTOM_KEY_PATTERN = /^[A-Za-z0-9_-]{8,40}$/;
async function setCustomKey(userId, plainKey) {
  let insertedRows;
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
    `UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE user_id = $1 AND status = 'active' AND id <> $2`,
    [userId, insertedRows[0].id]
  );
  return plainKey;
}

module.exports = { readActiveKey, makeNewKey, findKeyOwner, setCustomKey, CUSTOM_KEY_PATTERN };
