'use strict';

const { query } = require('../lib/db');

const DEFAULT_TIER = 'FREE';
const DEFAULT_STATUS = 'active';
const OWNER_TIER = 'OWNER';
// tier_expires_at dibaca lewat to_jsonb biar tetap jalan di db yang belum migrasi 007 (NULL = nggak habis)
const USER_COLUMNS = `id, google_id, email, name, picture, tier, status,
            daily_usage, last_usage_reset, created_at, updated_at, banned_at, ban_reason, session_version,
            (to_jsonb(users.*) ->> 'tier_expires_at')::timestamptz AS tier_expires_at,
            (to_jsonb(users.*) ->> 'display_name') AS display_name,
            (to_jsonb(users.*) ->> 'public_id') AS public_id`;
// ID angka user: acak per akun (migrasi 011), owner selalu angka ini
const OWNER_PUBLIC_ID = 10000000;

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function isOwnerEmail(email) {
  const configured = normalizeEmail(process.env.OWNER_EMAIL);
  return Boolean(configured && normalizeEmail(email) === configured);
}

// tier yang udah habis dianggap FREE, begitu juga 'OWNER' yang bukan OWNER_EMAIL
function effectiveTier(row, owner = isOwnerEmail(row?.email)) {
  if (owner) return OWNER_TIER;
  if (!row?.tier || row.tier === OWNER_TIER) return DEFAULT_TIER;
  if (row.tier_expires_at && new Date(row.tier_expires_at) <= new Date()) return DEFAULT_TIER;
  return row.tier;
}

// nama akun: pilihan user sendiri, atau dari email (huruf sebelum angka/simbol pertama)
function defaultAccountName(email) {
  const local = String(email || '').split('@')[0];
  const word = local.replace(/[^A-Za-z]+/g, ' ').trim().split(' ')[0] || 'User';
  return (word.charAt(0).toUpperCase() + word.slice(1)).slice(0, 24);
}
function accountName(row) {
  return (row?.display_name && String(row.display_name).trim()) || defaultAccountName(row?.email);
}

function publicId(row, owner = isOwnerEmail(row?.email)) {
  if (owner) return OWNER_PUBLIC_ID;
  return row?.public_id ? Number(row.public_id) : null;
}

// cari akun lewat ID angka, uuid, atau email (buat Dev Panel)
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
async function findByAnyId(value) {
  const who = String(value || '').trim().slice(0, 200);
  if (!who) return null;
  let rows;
  if (UUID_RE.test(who)) rows = await query('SELECT id,email,name FROM users WHERE id=$1', [who]);
  else if (/^\d{8}$/.test(who)) {
    if (Number(who) === OWNER_PUBLIC_ID) {
      if (!process.env.OWNER_EMAIL) return null;
      rows = await query('SELECT id,email,name FROM users WHERE lower(email)=lower($1)', [normalizeEmail(process.env.OWNER_EMAIL)]);
    } else {
      try { rows = await query('SELECT id,email,name FROM users WHERE public_id=$1', [Number(who)]); }
      catch (e) { if (e.code === '42703') return null; throw e; }
    }
  } else rows = await query('SELECT id,email,name FROM users WHERE lower(email)=lower($1)', [normalizeEmail(who)]);
  return rows[0] || null;
}

function mapUser(row) {
  if (!row) return null;
  const owner = isOwnerEmail(row.email);
  const tier = effectiveTier(row, owner);
  return {
    id: row.id,
    publicId: publicId(row, owner),
    googleId: row.google_id,
    email: row.email,
    name: row.name,
    picture: row.picture || '',
    tier,
    tierExpiresAt: !owner && tier !== DEFAULT_TIER && row.tier_expires_at ? new Date(row.tier_expires_at).toISOString() : null,
    status: row.status || DEFAULT_STATUS,
    dailyUsage: Number(row.daily_usage || 0),
    sessionVersion: Number(row.session_version || 0),
    lastUsageReset: row.last_usage_reset || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isOwner: owner,
    accountName: accountName(row),
    displayName: row.display_name || null
  };
}

async function findByGoogleIdOrEmail(googleId, email) {
  const rows = await query(
    `SELECT ${USER_COLUMNS}
       FROM users
      WHERE google_id = $1 OR lower(email) = lower($2)
      ORDER BY CASE WHEN google_id = $1 THEN 0 ELSE 1 END
      LIMIT 1`,
    [String(googleId), normalizeEmail(email)]
  );
  return rows[0] || null;
}

async function findByIdOrGoogleId(identity) {
  const value = String(identity || '');
  const rows = await query(
    `SELECT ${USER_COLUMNS}
       FROM users
      WHERE google_id = $1 OR id::text = $1
      LIMIT 1`,
    [value]
  );
  return rows[0] || null;
}

async function upsertGoogleUser(profile) {
  const googleId = String(profile.googleId || profile.sub || '').trim();
  const email = normalizeEmail(profile.email);
  const name = String(profile.name || email.split('@')[0]).trim();
  const picture = String(profile.picture || '').trim();

  if (!googleId || !email) {
    const error = new Error('Identitas Google-nya nggak lengkap.');
    error.code = 'INVALID_GOOGLE_PROFILE';
    throw error;
  }

  const existing = await findByGoogleIdOrEmail(googleId, email);
  const owner = isOwnerEmail(email);

  if (existing) {
    const rows = await query(
      `UPDATE users
          SET google_id = $1,
              email = $2,
              name = $3,
              picture = $4,
              tier = CASE WHEN $5 THEN 'OWNER' ELSE COALESCE(NULLIF(tier, ''), 'FREE') END,
              updated_at = NOW()
        WHERE id = $6
        RETURNING ${USER_COLUMNS}`,
      [googleId, email, name, picture, owner, existing.id]
    );
    return mapUser(rows[0]);
  }

  let rows;
  try {
    rows = await query(
      `INSERT INTO users
         (google_id, email, name, picture, tier, status, daily_usage, last_usage_reset, created_at, updated_at, banned_at, ban_reason)
       VALUES ($1, $2, $3, $4, $5, $6, 0, CURRENT_DATE, NOW(), NOW(), NULL, NULL)
       RETURNING ${USER_COLUMNS}`,
      [googleId, email, name, picture, owner ? OWNER_TIER : DEFAULT_TIER, DEFAULT_STATUS]
    );
  } catch (error) {
    // dua login pertama barengan: row udah dibikin request lain, update aja
    if (error.code === '23505' && !profile.retried) return upsertGoogleUser({ ...profile, retried: true });
    throw error;
  }
  return mapUser(rows[0]);
}

async function getUserForSession(session) {
  const identity = session?.sub || session?.googleId || '';
  const row = await findByIdOrGoogleId(identity);
  // cookie dari sebelum logout/blokir terakhir versinya lama, ditolak
  if (row && Number(session?.sv || 0) !== Number(row.session_version || 0)) return null;
  return mapUser(row);
}

async function revokeSessions(userId) {
  await query('UPDATE users SET session_version = session_version + 1, updated_at = NOW() WHERE id = $1', [userId]);
}

async function getUserById(id) {
  const rows = await query(
    `SELECT ${USER_COLUMNS}
       FROM users WHERE id = $1 LIMIT 1`,
    [id]
  );
  return mapUser(rows[0]);
}

// ---------- akun email + sandi ----------
const AUTH_COLUMNS = "id, google_id, email, name, picture, tier, status, session_version, password_hash, email_verified, failed_login_count, locked_until, (to_jsonb(users.*) ->> 'tier_expires_at')::timestamptz AS tier_expires_at";

async function findAuthByEmail(email) {
  const rows = await query(`SELECT ${AUTH_COLUMNS} FROM users WHERE lower(email) = lower($1) LIMIT 1`, [normalizeEmail(email)]);
  return rows[0] || null;
}

async function createPasswordUser({ name, email, passwordHash }) {
  const normalized = normalizeEmail(email);
  const rows = await query(
    `INSERT INTO users (google_id, email, name, picture, tier, status, password_hash, password_updated_at, email_verified, created_at, updated_at)
     VALUES (NULL, $1, $2, '', $3, $4, $5, NOW(), false, NOW(), NOW())
     RETURNING ${AUTH_COLUMNS}`,
    [normalized, String(name).trim(), isOwnerEmail(normalized) ? OWNER_TIER : DEFAULT_TIER, DEFAULT_STATUS, passwordHash]
  );
  return rows[0];
}

async function markEmailVerified(userId) {
  await query('UPDATE users SET email_verified = true, updated_at = NOW() WHERE id = $1', [userId]);
}

// sandi baru (udah lolos kode email): buka kunci + logout semua sesi lain
async function setPassword(userId, passwordHash) {
  const rows = await query(
    `UPDATE users SET password_hash = $2, password_updated_at = NOW(), email_verified = true,
            failed_login_count = 0, locked_until = NULL, session_version = session_version + 1, updated_at = NOW()
      WHERE id = $1 RETURNING ${AUTH_COLUMNS}`,
    [userId, passwordHash]
  );
  return rows[0] || null;
}

const MAX_FAILED_LOGINS = 10;
const LOCK_MINUTES = 15;
async function recordFailedLogin(userId) {
  await query(
    `UPDATE users SET
        locked_until = CASE WHEN failed_login_count + 1 >= $2 THEN NOW() + make_interval(mins => $3) ELSE locked_until END,
        failed_login_count = CASE WHEN failed_login_count + 1 >= $2 THEN 0 ELSE failed_login_count + 1 END
      WHERE id = $1`,
    [userId, MAX_FAILED_LOGINS, LOCK_MINUTES]
  );
}
async function clearFailedLogins(userId) {
  await query('UPDATE users SET failed_login_count = 0, locked_until = NULL WHERE id = $1 AND (failed_login_count <> 0 OR locked_until IS NOT NULL)', [userId]);
}

// Google udah buktiin emailnya. Kalau akun ini punya sandi yang belum pernah diverifikasi,
// bisa jadi didaftarin orang lain duluan: buang sandinya + sesinya.
async function secureGoogleLink(userId) {
  try {
    const rows = await query(
      `UPDATE users SET
          password_hash = CASE WHEN email_verified THEN password_hash ELSE NULL END,
          session_version = CASE WHEN NOT email_verified AND password_hash IS NOT NULL THEN session_version + 1 ELSE session_version END,
          email_verified = true, updated_at = NOW()
        WHERE id = $1 AND email_verified = false
        RETURNING session_version`,
      [userId]
    );
    return rows[0] ? Number(rows[0].session_version) : null;
  } catch (error) {
    // sebelum migrasi 006 belum ada akun sandi, skip
    if (error.code === '42703') return null;
    throw error;
  }
}

// ---------- halaman Profil ----------
async function findAuthById(userId) {
  const rows = await query(`SELECT ${AUTH_COLUMNS} FROM users WHERE id = $1 LIMIT 1`, [userId]);
  return rows[0] || null;
}

async function setDisplayName(userId, displayName) {
  await query('UPDATE users SET display_name = $2, updated_at = NOW() WHERE id = $1', [userId, displayName]);
}

// email baru udah dibuktiin lewat kode. Bentrok sama akun lain -> error 23505 dari database.
async function changeEmail(userId, newEmail) {
  const rows = await query(
    `UPDATE users SET email = $2, email_verified = true, updated_at = NOW() WHERE id = $1 RETURNING ${AUTH_COLUMNS}`,
    [userId, normalizeEmail(newEmail)]
  );
  return rows[0] || null;
}

module.exports = {
  defaultAccountName, accountName, publicId, findByAnyId, OWNER_PUBLIC_ID,
  findAuthByEmail, findAuthById, setDisplayName, changeEmail,
  createPasswordUser,
  markEmailVerified,
  setPassword,
  recordFailedLogin,
  clearFailedLogins,
  secureGoogleLink,
  MAX_FAILED_LOGINS,
  upsertGoogleUser,
  getUserForSession,
  getUserById,
  revokeSessions,
  isOwnerEmail,
  mapUser
};
