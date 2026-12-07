'use strict';
// Mode maintenance: kalau dinyalain owner, semua (halaman, login, daftar, API) nampilin
// info maintenance kecuali buat owner. Dicek di server, bukan cuma di browser.
// Statusnya di server_settings, di-cache beberapa detik per instance.
const { query } = require('../lib/db');

const TTL_MS = 5000;
const DEFAULT_MESSAGE = 'Lagi Maintenance, server badmood.';
let cached = null;
let cachedAt = 0;

async function state() {
  if (cached && Date.now() - cachedAt < TTL_MS) return cached;
  try {
    // to_jsonb: kolom waktu mulai & pengumuman (migrasi 022) bisa belum ada
    const row = (await query('SELECT to_jsonb(server_settings.*) AS s FROM server_settings WHERE id=1'))[0]?.s || {};
    cached = {
      enabled: row.maintenance_enabled === true,
      message: String(row.maintenance_message || '').trim() || DEFAULT_MESSAGE,
      since: row.maintenance_enabled === true ? row.maintenance_since || null : null,
      announcement: announcement(row)
    };
  } catch (e) {
    // db error: jangan sampai owner kekunci
    console.error('Maintenance flag read failed:', { code: e?.code || null });
    cached = { enabled: false, message: DEFAULT_MESSAGE, since: null, announcement: null };
  }
  cachedAt = Date.now();
  return cached;
}

// pengumuman dari Dev Panel (tampil di login & Home), null kalau kosong
function announcement(row) {
  const message = String(row.announce_message || '').trim();
  if (!message) return null;
  return {
    id: String(row.announce_at ? new Date(row.announce_at).getTime() : 0),
    message,
    message2: String(row.announce_message2 || '').trim(),
    buttonLabel: String(row.announce_button_label || '').trim(),
    buttonUrl: String(row.announce_button_url || '').trim(),
    at: row.announce_at || null
  };
}

// isi kartu pengumuman (dipakai /account/announcement & halaman maintenance)
async function publicState() {
  const s = await state();
  return { maintenance: s.enabled ? { message: s.message, since: s.since } : null, announcement: s.announcement };
}

function invalidate() { cached = null; cachedAt = 0; }

module.exports = { state, publicState, invalidate, DEFAULT_MESSAGE };
