'use strict';
// API key pribadi tiap user (dipakai untuk endpoint Premium). Yang disimpan hanya hash SHA-256,
// sama dengan versi lama, jadi API key lama tetap berlaku. Isi key hanya terlihat saat dibuat.
const crypto = require('crypto');
const { query } = require('../lib/db');

const KEY_PREFIX = 'yannz_live_';

function hashKey(plainKey) {
  return crypto.createHash('sha256').update(String(plainKey)).digest('hex');
}

async function readActiveKey(userId) {
  const [keyRow] = await query(
    `SELECT id, key_prefix, created_at, last_used_at FROM api_keys
      WHERE user_id = $1 AND status = 'active' ORDER BY created_at DESC LIMIT 1`,
    [userId]
  );
  return keyRow || null;
}

// Mencabut key lama milik user lalu membuat key baru. Hasil: isi key (tampilkan sekali saja).
async function makeNewKey(userId) {
  const plainKey = KEY_PREFIX + crypto.randomBytes(24).toString('base64url');
  await query(`UPDATE api_keys SET status = 'revoked', revoked_at = NOW() WHERE user_id = $1 AND status = 'active'`, [userId]);
  await query(
    'INSERT INTO api_keys (user_id, name, key_hash, key_prefix) VALUES ($1, $2, $3, $4)',
    [userId, 'Utama', hashKey(plainKey), plainKey.slice(0, KEY_PREFIX.length + 4)]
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
