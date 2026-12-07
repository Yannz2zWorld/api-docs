'use strict';
// Cloudflare Turnstile buat semua jalur login (email, daftar, kode, reset, Google).
// Mati kalau TURNSTILE_SITE_KEY / TURNSTILE_SECRET_KEY belum diisi, jadi login tetap jalan.
// Secret key cuma di server, jangan di-log.
const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const siteKey = () => process.env.TURNSTILE_SITE_KEY || '';
const isEnabled = () => Boolean(process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);

// → { ok: true } | { ok: false, status, error, message }
async function verify(token, remoteIp) {
  if (typeof token !== 'string' || !token || token.length > 2048) {
    return { ok: false, status: 400, error: 'TURNSTILE_REQUIRED', message: 'Selesaikan verifikasi keamanan (Cloudflare) dulu.' };
  }
  const form = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token });
  if (remoteIp) form.set('remoteip', remoteIp);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const r = await fetch(VERIFY_URL, { method: 'POST', body: form, signal: controller.signal });
    const data = await r.json().catch(() => ({}));
    if (r.ok && data.success === true) return { ok: true };
    return { ok: false, status: 403, error: 'TURNSTILE_FAILED', message: 'Verifikasi keamanan gagal atau udah kedaluwarsa. Coba lagi ya.' };
  } catch {
    // nggak dapet jawaban dari Cloudflare = tolak
    return { ok: false, status: 503, error: 'TURNSTILE_UNAVAILABLE', message: 'Verifikasi keamanan lagi nggak bisa dihubungi. Coba lagi bentar ya.' };
  } finally {
    clearTimeout(timer);
  }
}

// middleware: ambil turnstileToken dari body, hapus abis dicek
function guard() {
  return async (req, res, next) => {
    if (req.method !== 'POST' || !isEnabled()) { if (req.body) delete req.body.turnstileToken; return next(); }
    const token = req.body && req.body.turnstileToken;
    if (req.body) delete req.body.turnstileToken;
    const ip = (req.ip || '').replace(/^::ffff:/, '') || undefined;
    const result = await verify(token, ip);
    if (result.ok) return next();
    res.status(result.status).json({ success: false, error: result.error, message: result.message });
  };
}

// buat /auth/google?ts=<token>: gagal cek -> balik ke halaman login, nggak lanjut ke Google
function redirectGuard(back = '/?login=turnstile') {
  return async (req, res, next) => {
    if (!isEnabled()) return next();
    const ip = (req.ip || '').replace(/^::ffff:/, '') || undefined;
    const result = await verify(req.query.ts, ip);
    if (result.ok) return next();
    res.redirect(back);
  };
}

module.exports = { siteKey, isEnabled, verify, guard, redirectGuard };
