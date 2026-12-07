'use strict';

const { neon } = require('@neondatabase/serverless');

let sqlClient;

function getSql() {
  if (!process.env.DATABASE_URL) {
    const error = new Error('Database belum diatur. Tambahin DATABASE_URL di environment server.');
    error.code = 'DATABASE_NOT_CONFIGURED';
    throw error;
  }

  if (!sqlClient) {
    sqlClient = neon(process.env.DATABASE_URL);
  }
  return sqlClient;
}

function wrapError(error) {
  // jangan log connection string, parameter SQL, atau detail error dari Neon
  const wrapped = new Error('Operasi database gagal.');
  wrapped.code = error.code || 'DATABASE_QUERY_FAILED';
  wrapped.isDatabaseError = true;
  wrapped.cause = error;
  return wrapped;
}

async function query(text, params = []) {
  try {
    const sql = getSql();
    return await sql.query(text, params);
  } catch (error) {
    throw wrapError(error);
  }
}

// Jalanin [{text, params}] dalam satu transaksi. Hasil: array rows per query.
async function transaction(statements) {
  try {
    const sql = getSql();
    return await sql.transaction(statements.map(s => sql.query(s.text, s.params || [])));
  } catch (error) {
    throw wrapError(error);
  }
}

async function healthCheck() {
  const rows = await query('SELECT 1 AS ok');
  return Number(rows?.[0]?.ok) === 1;
}

// Tabel & kolom yang dipakai. Kalau ada yang kurang = migrasi belum jalan (/health/database).
const REQUIRED_SCHEMA = {
  users: ['id', 'google_id', 'email', 'name', 'picture', 'tier', 'status', 'created_at', 'updated_at', 'session_version', 'password_hash', 'email_verified', 'failed_login_count', 'locked_until', 'public_id', 'last_seen_at', 'last_ip', 'last_country', 'last_region', 'last_battery_level', 'last_battery_charging', 'tier_expires_at', 'permanent_tier'],
  api_keys: ['id', 'user_id', 'name', 'key_hash', 'key_prefix', 'key_encrypted', 'status', 'last_used_at', 'created_at', 'revoked_at'],
  premium_packages: ['id', 'name', 'tier', 'price', 'duration_days', 'active', 'created_at', 'updated_at'],
  premium_orders: ['id', 'user_id', 'package_id', 'package_name', 'tier', 'duration_days', 'method', 'amount', 'fee', 'total', 'net_amount', 'gateway_invoice_id', 'qr_string', 'status', 'reject_reason', 'reviewed_by', 'expired_at', 'paid_at', 'created_at'],
  premium_order_proofs: ['order_id', 'mime', 'size_bytes', 'data', 'created_at'],
  site_images: ['name', 'mime', 'size_bytes', 'data', 'updated_at'],
  auth_codes: ['id', 'user_id', 'purpose', 'code_hash', 'attempts', 'expires_at', 'consumed_at', 'created_at'],
  audit_logs: ['id', 'actor_user_id', 'action', 'target_type', 'target_id', 'metadata', 'ip_address', 'created_at'],
  endpoint_settings: ['path', 'custom_name', 'custom_description', 'custom_category', 'required_tier', 'hidden', 'deleted', 'updated_at'],
  server_settings: ['id', 'maintenance_enabled', 'maintenance_message', 'maintenance_since', 'announce_message', 'announce_at', 'updated_at', 'payment_gopay_number', 'payment_gopay_name', 'payment_dana_number', 'payment_dana_name']
};

// Index unik yang dibutuhin ON CONFLICT. Tanpa ini insert-nya error.
const REQUIRED_UNIQUE = [['users', ['google_id']], ['server_settings', ['id']], ['api_keys', ['key_hash']], ['premium_orders', ['id']], ['premium_orders', ['gateway_invoice_id']]];

async function checkSchema() {
  const rows = await query(
    `SELECT table_name, column_name FROM information_schema.columns
      WHERE table_schema = current_schema() AND table_name = ANY($1::text[])`,
    [Object.keys(REQUIRED_SCHEMA)]
  );
  const present = new Set(rows.map(r => `${r.table_name}.${r.column_name}`));
  const missing = [];
  for (const [table, columns] of Object.entries(REQUIRED_SCHEMA)) {
    for (const column of columns) if (!present.has(`${table}.${column}`)) missing.push(`${table}.${column}`);
  }
  const indexes = await query(
    `SELECT t.relname AS table_name, array_agg(a.attname ORDER BY k.ord)::text[] AS columns
       FROM pg_index i
       JOIN pg_class t ON t.oid = i.indrelid
       JOIN pg_namespace n ON n.oid = t.relnamespace AND n.nspname = current_schema()
       CROSS JOIN LATERAL unnest(i.indkey) WITH ORDINALITY AS k(attnum, ord)
       JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = k.attnum
      WHERE i.indisunique AND t.relname = ANY($1::text[])
      GROUP BY i.indexrelid, t.relname`,
    [[...new Set(REQUIRED_UNIQUE.map(([t]) => t))]]
  );
  const unique = new Set(indexes.map(r => `${r.table_name}(${[...r.columns].sort().join(',')})`));
  for (const [table, columns] of REQUIRED_UNIQUE) {
    const key = `${table}(${[...columns].sort().join(',')})`;
    if (!unique.has(key)) missing.push(`unique:${table}(${columns.join(',')})`);
  }
  return { ok: missing.length === 0, missing };
}

module.exports = { query, transaction, healthCheck, checkSchema, REQUIRED_SCHEMA };
