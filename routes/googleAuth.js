'use strict';
// Login Google (alur redirect OAuth). Cara kerjanya sama dengan versi lama:
// /auth/google -> halaman Google -> /auth/google/callback -> cookie sesi -> /home.
const express = require('express');
const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');
const userService = require('../services/userService');
const auditService = require('../services/auditService');
const maintenanceService = require('../services/maintenanceService');
const turnstile = require('../services/turnstileService');
const { classifyDatabaseError } = require('../lib/authErrors');
const { issueSession, readCookies, setCookie, clearCookie } = require('../lib/session');
const { readVisitorIp } = require('../lib/visitor');

const router = express.Router();

function readGoogleClientId() {
  return process.env.GOOGLE_CLIENT_ID || '';
}

// Domain yang boleh menerima callback Google. Tiap domain harus didaftarkan di Google Cloud
// sebagai Authorized redirect URI: https://<domain>/auth/google/callback
function readAllowedOrigins() {
  const allowedOrigins = new Set(['https://apiz2z.web.id', 'https://apiz2z.vercel.app']);
  if (process.env.VERCEL_URL) allowedOrigins.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.PUBLIC_BASE_URL) allowedOrigins.add(process.env.PUBLIC_BASE_URL.replace(/\/+$/, ''));
  for (const extraOrigin of String(process.env.CORS_ORIGINS || '').split(',')) {
    if (extraOrigin.trim()) allowedOrigins.add(extraOrigin.trim().replace(/\/+$/, ''));
  }
  return allowedOrigins;
}

function makeCallbackUrl(request) {
  const requestOrigin = `${request.protocol}://${request.get('host')}`;
  if (readAllowedOrigins().has(requestOrigin)) return `${requestOrigin}/auth/google/callback`;
  return process.env.GOOGLE_CALLBACK_URL || 'https://apiz2z.web.id/auth/google/callback';
}

function makeGoogleClient(request) {
  return new OAuth2Client(readGoogleClientId(), process.env.GOOGLE_CLIENT_SECRET || undefined, makeCallbackUrl(request));
}

function sameText(firstText, secondText) {
  const firstBuffer = Buffer.from(String(firstText || ''));
  const secondBuffer = Buffer.from(String(secondText || ''));
  return firstBuffer.length > 0 && firstBuffer.length === secondBuffer.length && crypto.timingSafeEqual(firstBuffer, secondBuffer);
}

// Tujuan setelah login (?next=): hanya halaman di situs ini.
function readSafeNextPage(nextPage) {
  return typeof nextPage === 'string' && /^\/[a-z0-9][a-z0-9/_-]{0,60}$/i.test(nextPage) ? nextPage : '';
}

router.get('/auth/google', turnstile.redirectGuard(), (request, response) => {
  if (!readGoogleClientId() || !process.env.AUTH_SECRET) return response.redirect('/?login=google_not_ready');
  const loginState = crypto.randomBytes(32).toString('base64url');
  setCookie(response, 'oauth_state', loginState, 600);
  const nextPage = readSafeNextPage(request.query.next);
  if (nextPage) setCookie(response, 'oauth_next', nextPage, 600);
  const googleLoginUrl = makeGoogleClient(request).generateAuthUrl({
    access_type: 'online',
    scope: ['openid', 'email', 'profile'],
    include_granted_scopes: true,
    state: loginState,
    prompt: 'select_account'
  });
  response.redirect(googleLoginUrl);
});

router.get('/auth/google/callback', async (request, response) => {
  const cookies = readCookies(request);
  clearCookie(response, 'oauth_state');
  clearCookie(response, 'oauth_next');
  try {
    const { code, state, error } = request.query;
    if (error) return response.redirect('/?login=google_denied');
    if (!code || !state || !sameText(state, cookies.oauth_state)) return response.redirect('/?login=google_state');

    const googleClient = makeGoogleClient(request);
    const { tokens } = await googleClient.getToken(String(code));
    if (!tokens || !tokens.id_token) throw new Error('Google tidak mengirim id_token.');
    // Tetap diverifikasi: tanda tangan, audience, issuer dan masa berlaku.
    const ticket = await googleClient.verifyIdToken({ idToken: tokens.id_token, audience: readGoogleClientId() });
    const googleProfile = ticket.getPayload();
    if (!googleProfile || !googleProfile.sub || !googleProfile.email || googleProfile.email_verified !== true) {
      return response.redirect('/?login=google_email');
    }
    const maintenanceState = await maintenanceService.state();
    if (maintenanceState.enabled && !userService.isOwnerEmail(googleProfile.email)) return response.redirect('/?login=maintenance');

    const account = await userService.upsertGoogleUser({
      googleId: googleProfile.sub,
      email: googleProfile.email,
      name: googleProfile.name,
      picture: googleProfile.picture
    });
    if (account.status !== 'active') return response.redirect('/?login=restricted');
    const sessionVersion = await userService.secureGoogleLink(account.id);
    if (sessionVersion !== null) account.sessionVersion = sessionVersion;
    issueSession(response, googleProfile.sub, account, 'google');
    await auditService.writeAudit({ actorUserId: account.id, action: 'login', targetType: 'session', metadata: { provider: 'google' }, ipAddress: readVisitorIp(request) }).catch(() => {});
    response.redirect(readSafeNextPage(cookies.oauth_next) || '/home');
  } catch (error) {
    const failedStage = error && error.isDatabaseError ? classifyDatabaseError(error).error : 'OAUTH_EXCHANGE_FAILED';
    console.error('Login Google gagal:', { stage: failedStage, code: (error && error.code) || null });
    response.redirect('/?login=google_error');
  }
});

module.exports = router;
