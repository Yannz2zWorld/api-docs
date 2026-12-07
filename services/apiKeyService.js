'use strict';
// API key pribadi tiap user (buat endpoint Premium).
// Pencocokan pakai hash SHA-256 (key lama tetap jalan). Isi key juga disimpan terenkripsi
// AES-256-GCM pakai AUTH_SECRET, biar bisa ditampilkan lagi di Home dan Docs.
// Key lama yang belum punya versi terenkripsi tetap berlaku, tapi isinya nggak bisa ditampilkan.
const crypto = require('crypto');
const { query } = require('../lib/db');

// Format key baru: zeroapikey- + 15 huruf/angka acak (contoh zeroapikey-k7Qx2mP9aZ1bR4t).
// Key lama yannz_live_... tetap jalan karena dicocokkan lewat hash.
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
    return null; // AUTH_SECRET diganti: key lama nggak bisa dibuka lagi, user tinggal bikin ulang
  }
}

// Key aktif milik user. plainKey = null kalau key-nya dibuat sebelum migrasi 028.
async function readActiveKey(userId) {
  const [keyRow] = await query(
    `SELECT id, key_prefix, key_encrypted, created_at, last_used_at FROM api_keys
      WHERE user_id = $1 AND status = 'active' ORDER BY created_at DESC LIMIT 1`,
    [userId]
  );
  if (!keyRow) return null;
  return { prefix: keyRow.key_prefix, plainKey: decryptKey(keyRow.key_encrypted), createdAt: keyRow.created_at, lastUsedAt: keyRow.last_used_at };
}

// Cabut key lama, bikin yang baru. Hasil: isi key.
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

// Mencari pemilik key. Hasil: { userId, email, tier, tierExpiresAt, userStatus } atau null.
async function findKeyOwner(plainKey) {
  if (!plainKey || String(plainKey).length > 200) return null;
  const [ownerRow] = await query(
    `SELECT api_keys.id AS key_id, users.id AS user_id, users.email, users.tier, users.tier_expires_at, users.status AS user_status
       FROM api_keys JOIN users ON users.id = api_keys.user_id
      WHERE api_keys.key_hash = $1 AND api_keys.status = 'active'
        AND ((to_jsonb(api_keys.*) ->> 'expires_at') IS NULL OR (to_jsonb(api_keys.*) ->> 'expires_at')::timestamptz > NOW())`,
    [hashKey(plainKey)]
  );
  if (!ownerRow) return null;
  query('UPDATE api_keys SET last_used_at = NOW() WHERE id = $1', [ownerRow.key_id]).catch(() => {});
  return { userId: ownerRow.user_id, email: ownerRow.email, tier: ownerRow.tier, tierExpiresAt: ownerRow.tier_expires_at, userStatus: ownerRow.user_status };
}

module.exports = { readActiveKey, makeNewKey, findKeyOwner };
