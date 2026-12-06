'use strict';
// Data akun untuk halaman web: profil, info pengunjung (IP/lokasi), baterai, logout.
const express = require('express');
const userService = require('../services/userService');
const auditService = require('../services/auditService');
const maintenanceService = require('../services/maintenanceService');
const presenceService = require('../services/presenceService');
const turnstile = require('../services/turnstileService');
const emailService = require('../services/emailService');
const { readSession, clearSession, loadAccount, apiNeedsLogin } = require('../lib/session');
const { readVisitor } = require('../lib/visitor');

const router = express.Router();

// Pengaturan halaman login: tombol Google aktif atau tidak, Turnstile, daftar email.
router.get('/auth/config', (request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json({
    googleReady: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.AUTH_SECRET),
    emailReady: emailService.isConfigured(),
    turnstileSiteKey: turnstile.isEnabled() ? turnstile.siteKey() : null
  });
});

// IP dan lokasi pengunjung sendiri (boleh tanpa login, dipakai kartu info).
router.get('/account/visitor', (request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json({ success: true, visitor: readVisitor(request) });
});

// Pengumuman dan status maintenance untuk kartu di halaman.
router.get('/account/announcement', async (request, response) => {
  response.set('Cache-Control', 'no-store');
  try {
    response.json({ success: true, ...(await maintenanceService.publicState()) });
  } catch {
    response.json({ success: true, maintenance: null, announcement: null });
  }
});

router.get('/account/me', async (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  try {
    const account = await loadAccount(request, response);
    if (!account) return response.status(401).json({ success: false, error: 'NOT_LOGGED_IN' });
    response.json({
      success: true,
      user: {
        name: account.name,
        accountName: account.accountName,
        email: account.email,
        picture: account.picture,
        publicId: account.publicId,
        provider: account.provider,
        isOwner: account.isOwner,
        createdAt: account.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
});

// Dikirim halaman tiap beberapa menit: menyimpan IP, lokasi dan baterai terakhir untuk Dev Panel.
router.post('/account/presence', apiNeedsLogin, async (request, response, next) => {
  try {
    const batteryInput = request.body && request.body.battery;
    const battery = batteryInput && typeof batteryInput === 'object'
      ? { level: Number(batteryInput.level), charging: batteryInput.charging === true ? true : batteryInput.charging === false ? false : undefined }
      : null;
    await presenceService.savePresence(request.account.id, readVisitor(request), battery);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post('/auth/logout', async (request, response) => {
  const sessionData = readSession(request);
  clearSession(response);
  if (sessionData && sessionData.userId) {
    // Semua cookie akun ini ikut tidak berlaku, termasuk yang tersalin ke perangkat lain.
    try {
      await userService.revokeSessions(sessionData.userId);
    } catch (error) {
      console.error('Logout gagal disimpan:', { code: (error && error.code) || null });
      return response.status(503).json({ success: false, error: 'DATABASE_UNAVAILABLE', message: 'Logout belum tersimpan di server. Coba lagi ya.' });
    }
    await auditService.writeAudit({ actorUserId: sessionData.userId, action: 'logout', targetType: 'session' }).catch(() => {});
  }
  response.json({ success: true });
});

module.exports = router;
