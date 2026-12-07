'use strict';
// Sesi login di cookie "yannz_session" (terenkripsi AES-256-GCM dengan AUTH_SECRET).
// Nama cookie dan formatnya sama dengan versi lama, jadi user yang sudah login tidak ter-logout.
const crypto = require('crypto');
const userService = require('../services/userService');

const SESSION_COOKIE_NAME = 'yannz_session';
const SESSION_DAYS = 7;

function readAuthSecret() {
  return process.env.AUTH_SECRET || '';
}

function makeEncryptionKey() {
  return crypto.createHash('sha256').update(readAuthSecret()).digest();
}

function encryptSession(sessionData) {
  if (!readAuthSecret()) throw Object.assign(new Error('AUTH_SECRET belum diatur.'), { code: 'AUTH_NOT_CONFIGURED' });
  const initialVector = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', makeEncryptionKey(), initialVector);
  const encryptedData = Buffer.concat([cipher.update(Buffer.from(JSON.stringify(sessionData))), cipher.final()]);
  return [initialVector, cipher.getAuthTag(), encryptedData].map((part) => part.toString('base64url')).join('.');
}

function decryptSession(sessionText) {
  if (!sessionText || !readAuthSecret()) return null;
  try {
    const [initialVector, authTag, encryptedData] = sessionText.split('.').map((part) => Buffer.from(part, 'base64url'));
    const decipher = crypto.createDecipheriv('aes-256-gcm', makeEncryptionKey(), initialVector);
    decipher.setAuthTag(authTag);
    const sessionData = JSON.parse(Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8'));
    if (!sessionData.exp || sessionData.exp < Date.now()) return null;
    return sessionData;
  } catch {
    return null;
  }
}

function setCookie(response, cookieName, cookieValue, maximumAgeSeconds) {
  response.append('Set-Cookie', `${cookieName}=${encodeURIComponent(cookieValue)}; Max-Age=${maximumAgeSeconds}; Path=/; HttpOnly; Secure; SameSite=Lax`);
}

function clearCookie(response, cookieName) {
  response.append('Set-Cookie', `${cookieName}=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax`);
}

function readCookies(request) {
  const cookieHeader = request.headers.cookie || '';
  const cookies = {};
  for (const cookiePart of cookieHeader.split(';')) {
    const separatorIndex = cookiePart.indexOf('=');
    if (separatorIndex < 1) continue;
    const rawValue = cookiePart.slice(separatorIndex + 1);
    let cookieValue = rawValue;
    try { cookieValue = decodeURIComponent(rawValue); } catch { /* nilai mentah dipakai */ }
    cookies[cookiePart.slice(0, separatorIndex).trim()] = cookieValue;
  }
  return cookies;
}

// subject: Google ID (login Google) atau ID user (login email). account: hasil userService.
function issueSession(response, subject, account, provider = 'google') {
  const sessionData = {
    sub: subject,
    userId: account.id,
    email: account.email,
    name: account.name,
    picture: account.picture || '',
    provider,
    sv: Number(account.sessionVersion || 0),
    iat: Date.now(),
    exp: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000
  };
  setCookie(response, SESSION_COOKIE_NAME, encryptSession(sessionData), SESSION_DAYS * 24 * 60 * 60);
  // Tanda buat animasi "Halo, nama!" di halaman pertama abis login (email maupun Google).
  // Sengaja bukan HttpOnly biar kebaca JS; isinya cuma angka 1.
  response.append('Set-Cookie', 'yannz_welcome=1; Max-Age=120; Path=/; Secure; SameSite=Lax');
}

function readSession(request) {
  return decryptSession(readCookies(request)[SESSION_COOKIE_NAME]);
}

function clearSession(response) {
  clearCookie(response, SESSION_COOKIE_NAME);
}

// Mengisi request.account dengan user yang login (atau null). Sesi lama / akun nonaktif dihapus.
async function loadAccount(request, response) {
  const sessionData = readSession(request);
  if (!sessionData) return null;
  const account = await userService.getUserForSession(sessionData);
  if (!account || account.status !== 'active') {
    clearSession(response);
    return null;
  }
  account.provider = sessionData.provider || 'google';
  return account;
}

// Untuk halaman: belum login dibawa ke halaman login.
function pageNeedsLogin(request, response, next) {
  loadAccount(request, response).then((account) => {
    if (!account) return response.redirect('/?next=' + encodeURIComponent(request.path));
    request.account = account;
    next();
  }).catch(next);
}

// Untuk API: belum login dijawab 401.
function apiNeedsLogin(request, response, next) {
  loadAccount(request, response).then((account) => {
    if (!account) return response.status(401).json({ success: false, error: 'NOT_LOGGED_IN', message: 'Login dulu ya.' });
    request.account = account;
    next();
  }).catch(next);
}

function apiNeedsOwner(request, response, next) {
  apiNeedsLogin(request, response, () => {
    if (!request.account.isOwner) return response.status(403).json({ success: false, error: 'OWNER_ONLY', message: 'Khusus developer.' });
    next();
  });
}

module.exports = {
  issueSession, readSession, clearSession, loadAccount, readCookies, setCookie, clearCookie,
  pageNeedsLogin, apiNeedsLogin, apiNeedsOwner
};
