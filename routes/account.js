'use strict';
// Data akun buat halaman web: profil, IP/lokasi, baterai, logout.
const express = require('express');
const userService = require('../services/userService');
const auditService = require('../services/auditService');
const maintenanceService = require('../services/maintenanceService');
const presenceService = require('../services/presenceService');
const turnstile = require('../services/turnstileService');
const emailService = require('../services/emailService');
const passwordService = require('../services/passwordService');
const authCodeService = require('../services/authCodeService');
const apiKeyService = require('../services/apiKeyService');
const { readSession, clearSession, loadAccount, apiNeedsLogin, issueSession, setCookie, clearCookie, readCookies } = require('../lib/session');
const { readVisitor } = require('../lib/visitor');
const crypto = require('crypto');

const router = express.Router();

// config halaman login: Google nyala/nggak, Turnstile, daftar email
router.get('/auth/config', (request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json({
    googleReady: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.AUTH_SECRET),
    emailReady: emailService.isConfigured(),
    turnstileSiteKey: turnstile.isEnabled() ? turnstile.siteKey() : null
  });
});

// IP & lokasi sendiri, boleh tanpa login (kartu info)
router.get('/account/visitor', (request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json({ success: true, visitor: readVisitor(request) });
});

// pengumuman + status maintenance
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

// dikirim halaman tiap beberapa menit: simpan IP, lokasi, baterai terakhir buat Dev Panel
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
    // naikin session_version: semua cookie akun ini mati, termasuk di HP lain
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

// ---------- Profil: nama, apikey custom, email, sandi ----------
const EMAIL_PATTERN = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const EMAIL_CHANGE_COOKIE = 'yannz_email_change';
const EMAIL_CHANGE_MINUTES = 15;

function sendProblem(response, statusCode, errorCode, message) {
  return response.status(statusCode).json({ success: false, error: errorCode, message });
}

function readTextField(request, fieldName) {
  return request.body && typeof request.body[fieldName] === 'string' ? request.body[fieldName] : '';
}

function readIpAddress(request) {
  return (request.ip || '').replace(/^::ffff:/, '').slice(0, 45) || null;
}

// cookie sesi dibikin ulang (email / versi sesi berubah), subjek & cara login tetap
function renewSession(request, response, authRow) {
  const sessionData = readSession(request) || {};
  issueSession(response, sessionData.sub || authRow.id, {
    id: authRow.id, email: authRow.email, name: authRow.name, picture: authRow.picture || '', sessionVersion: Number(authRow.session_version || 0)
  }, sessionData.provider || 'password');
}

// email baru yang lagi nunggu kode, ditandatangani biar nggak bisa diganti dari browser
function signEmailChange(userId, newEmail) {
  const payload = Buffer.from(JSON.stringify({ userId, newEmail, expiresAt: Date.now() + EMAIL_CHANGE_MINUTES * 60000 })).toString('base64url');
  const signature = crypto.createHmac('sha256', 'email-change:' + (process.env.AUTH_SECRET || '')).update(payload).digest('base64url');
  return payload + '.' + signature;
}

function readEmailChange(request, userId) {
  const [payload, signature] = String(readCookies(request)[EMAIL_CHANGE_COOKIE] || '').split('.');
  if (!payload || !signature) return null;
  const expectedSignature = crypto.createHmac('sha256', 'email-change:' + (process.env.AUTH_SECRET || '')).update(payload).digest('base64url');
  if (signature.length !== expectedSignature.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) return null;
  try {
    const pendingChange = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (pendingChange.userId !== userId || pendingChange.expiresAt < Date.now()) return null;
    return pendingChange.newEmail;
  } catch {
    return null;
  }
}

// sandi sekarang salah dihitung kayak login gagal (akun kekunci 15 menit kalau kebanyakan)
async function checkCurrentPassword(authRow, givenPassword) {
  if (authRow.locked_until && new Date(authRow.locked_until) > new Date()) return 'locked';
  if (!givenPassword || givenPassword.length > 128 || !(await passwordService.verifyPassword(givenPassword, authRow.password_hash))) {
    await userService.recordFailedLogin(authRow.id);
    return 'wrong';
  }
  await userService.clearFailedLogins(authRow.id);
  return 'ok';
}

function answerPasswordProblem(response, passwordState) {
  if (passwordState === 'locked') return sendProblem(response, 429, 'TOO_MANY_ATTEMPTS', 'Kebanyakan salah sandi. Coba lagi 15 menit lagi.');
  return sendProblem(response, 401, 'WRONG_PASSWORD', 'Sandi sekarang salah.');
}

// tolak request dari situs lain, semua route profil ngubah data akun
router.use('/account/profile', (request, response, next) => {
  const origin = request.get('origin');
  if (request.method === 'POST' && ((origin && origin !== `${request.protocol}://${request.get('host')}`) || request.get('sec-fetch-site') === 'cross-site')) {
    return sendProblem(response, 403, 'CSRF_BLOCKED', 'Origin ini nggak diizinkan.');
  }
  next();
});

router.get('/account/profile', apiNeedsLogin, async (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  try {
    const authRow = await userService.findAuthById(request.account.id);
    const activeKey = await apiKeyService.readActiveKey(request.account.id);
    response.json({
      success: true,
      profile: {
        accountName: request.account.accountName,
        email: request.account.email,
        picture: request.account.picture,
        provider: request.account.provider,
        isOwner: request.account.isOwner,
        hasPassword: Boolean(authRow && authRow.password_hash),
        apiKey: activeKey ? activeKey.plainKey : null,
        pendingEmail: readEmailChange(request, request.account.id)
      },
      emailReady: emailService.isConfigured()
    });
  } catch (error) {
    next(error);
  }
});

router.post('/account/profile/name', apiNeedsLogin, async (request, response, next) => {
  try {
    const newName = readTextField(request, 'name').replace(/[\u0000-\u001f\u007f<>]/g, '').trim();
    if (newName.length < 2 || newName.length > 24) return sendProblem(response, 400, 'INVALID_NAME', 'Nama harus 2–24 huruf.');
    await userService.setDisplayName(request.account.id, newName);
    await auditService.writeAudit({ actorUserId: request.account.id, action: 'profile_name', targetType: 'user', targetId: request.account.id, ipAddress: readIpAddress(request) }).catch(() => {});
    response.json({ success: true, accountName: newName, message: 'Nama udah diganti.' });
  } catch (error) {
    next(error);
  }
});

router.post('/account/profile/api-key', apiNeedsLogin, async (request, response, next) => {
  try {
    const wantedKey = readTextField(request, 'apiKey').trim();
    if (!apiKeyService.CUSTOM_KEY_PATTERN.test(wantedKey)) {
      return sendProblem(response, 400, 'INVALID_KEY', 'API key harus 8–40 karakter, cuma huruf, angka, - dan _.');
    }
    try {
      await apiKeyService.setCustomKey(request.account.id, wantedKey);
    } catch (error) {
      if (error.code === 'KEY_TAKEN') return sendProblem(response, 409, 'KEY_TAKEN', 'API key itu udah pernah dipakai. Coba yang lain.');
      throw error;
    }
    await auditService.writeAudit({ actorUserId: request.account.id, action: 'custom_api_key', targetType: 'api_key', ipAddress: readIpAddress(request) }).catch(() => {});
    response.json({ success: true, apiKey: wantedKey, message: 'API key udah diganti. Key lama udah nggak berlaku.' });
  } catch (error) {
    next(error);
  }
});

router.post('/account/profile/email/request', apiNeedsLogin, async (request, response, next) => {
  try {
    const newEmail = readTextField(request, 'email').trim().toLowerCase();
    if (request.account.isOwner) return sendProblem(response, 403, 'OWNER_EMAIL', 'Email owner diatur dari env OWNER_EMAIL, nggak bisa diganti di sini.');
    if (!EMAIL_PATTERN.test(newEmail) || newEmail.length > 254) return sendProblem(response, 400, 'INVALID_EMAIL', 'Format email-nya nggak valid.');
    if (newEmail === String(request.account.email).toLowerCase()) return sendProblem(response, 400, 'SAME_EMAIL', 'Itu email kamu yang sekarang.');
    if (userService.isOwnerEmail(newEmail)) return sendProblem(response, 409, 'EMAIL_TAKEN', 'Email ini udah dipakai akun lain.');
    if (!emailService.isConfigured()) return sendProblem(response, 503, 'EMAIL_NOT_CONFIGURED', 'Pengiriman email belum diatur.');
    const authRow = await userService.findAuthById(request.account.id);
    if (authRow.password_hash) {
      const passwordState = await checkCurrentPassword(authRow, readTextField(request, 'password'));
      if (passwordState !== 'ok') return answerPasswordProblem(response, passwordState);
    }
    if (await userService.findAuthByEmail(newEmail)) return sendProblem(response, 409, 'EMAIL_TAKEN', 'Email ini udah dipakai akun lain.');
    const issuedCode = await authCodeService.issueCode(request.account.id, 'verify');
    if (issuedCode.throttled) return sendProblem(response, 429, 'TOO_MANY_CODES', 'Tunggu sebentar sebelum minta kode lagi ya.');
    try {
      await emailService.sendCode({ to: newEmail, name: request.account.accountName, code: issuedCode.code, purpose: 'verify', minutes: issuedCode.minutes });
    } catch {
      return sendProblem(response, 502, 'EMAIL_SEND_FAILED', 'Email gagal dikirim. Coba lagi bentar ya.');
    }
    setCookie(response, EMAIL_CHANGE_COOKIE, signEmailChange(request.account.id, newEmail), EMAIL_CHANGE_MINUTES * 60);
    response.json({ success: true, message: `Kode udah dikirim ke ${newEmail}. Masukin di bawah ya.` });
  } catch (error) {
    next(error);
  }
});

router.post('/account/profile/email/confirm', apiNeedsLogin, async (request, response, next) => {
  try {
    const newEmail = readEmailChange(request, request.account.id);
    if (!newEmail) return sendProblem(response, 400, 'NO_PENDING_EMAIL', 'Waktunya habis. Minta kode baru ya.');
    if (!(await authCodeService.consumeCode(request.account.id, 'verify', readTextField(request, 'code')))) {
      return sendProblem(response, 400, 'INVALID_CODE', 'Kodenya salah atau udah kedaluwarsa.');
    }
    let authRow;
    try {
      authRow = await userService.changeEmail(request.account.id, newEmail);
    } catch (error) {
      if (error.code === '23505') return sendProblem(response, 409, 'EMAIL_TAKEN', 'Email ini udah dipakai akun lain.');
      throw error;
    }
    clearCookie(response, EMAIL_CHANGE_COOKIE);
    renewSession(request, response, authRow);
    await auditService.writeAudit({ actorUserId: request.account.id, action: 'email_change', targetType: 'user', targetId: request.account.id, ipAddress: readIpAddress(request) }).catch(() => {});
    response.json({ success: true, email: authRow.email, message: 'Email udah diganti.' });
  } catch (error) {
    next(error);
  }
});

// akun tanpa sandi (daftar lewat Google): bikin sandi pakai kode yang dikirim ke emailnya
router.post('/account/profile/password/code', apiNeedsLogin, async (request, response, next) => {
  try {
    if (!emailService.isConfigured()) return sendProblem(response, 503, 'EMAIL_NOT_CONFIGURED', 'Pengiriman email belum diatur.');
    const issuedCode = await authCodeService.issueCode(request.account.id, 'reset');
    if (issuedCode.throttled) return sendProblem(response, 429, 'TOO_MANY_CODES', 'Tunggu sebentar sebelum minta kode lagi ya.');
    try {
      await emailService.sendCode({ to: request.account.email, name: request.account.accountName, code: issuedCode.code, purpose: 'reset', minutes: issuedCode.minutes });
    } catch {
      return sendProblem(response, 502, 'EMAIL_SEND_FAILED', 'Email gagal dikirim. Coba lagi bentar ya.');
    }
    response.json({ success: true, message: `Kode udah dikirim ke ${request.account.email}.` });
  } catch (error) {
    next(error);
  }
});

router.post('/account/profile/password', apiNeedsLogin, async (request, response, next) => {
  try {
    const newPassword = readTextField(request, 'newPassword');
    const weakness = passwordService.passwordProblem(newPassword);
    if (weakness) return sendProblem(response, 400, 'WEAK_PASSWORD', weakness);
    const authRow = await userService.findAuthById(request.account.id);
    if (authRow.password_hash) {
      const passwordState = await checkCurrentPassword(authRow, readTextField(request, 'currentPassword'));
      if (passwordState !== 'ok') return answerPasswordProblem(response, passwordState);
    } else if (!(await authCodeService.consumeCode(request.account.id, 'reset', readTextField(request, 'code')))) {
      return sendProblem(response, 400, 'INVALID_CODE', 'Kodenya salah atau udah kedaluwarsa.');
    }
    const updatedRow = await userService.setPassword(request.account.id, await passwordService.hashPassword(newPassword));
    renewSession(request, response, updatedRow);
    await auditService.writeAudit({ actorUserId: request.account.id, action: 'password_change', targetType: 'user', targetId: request.account.id, ipAddress: readIpAddress(request) }).catch(() => {});
    response.json({ success: true, message: 'Sandi udah diganti. Perangkat lain udah otomatis logout.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
