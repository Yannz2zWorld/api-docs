'use strict';
// Gateway QRIS otomatis (Meldapay). Nama ini nggak pernah tampil di web.
// Env: MELDAPAY_API_KEY (live "MELDAPAY_..." / sandbox "SBX_...") dan MELDAPAY_WEBHOOK_SECRET.
// Key dikirim lewat ?apikey= (sesuai docs mereka), jadi URL request jangan di-log.
const crypto = require('crypto');

const MELDAPAY_BASE_URL = 'https://meldapay.com';

function isConfigured() {
  return Boolean(process.env.MELDAPAY_API_KEY);
}

function isSandbox() {
  return String(process.env.MELDAPAY_API_KEY || '').startsWith('SBX_');
}

async function callMeldapay(apiPath, parameters) {
  if (!isConfigured()) throw Object.assign(new Error('MELDAPAY_API_KEY belum diatur.'), { code: 'MELDAPAY_NOT_CONFIGURED' });
  const requestUrl = new URL(apiPath, MELDAPAY_BASE_URL);
  requestUrl.searchParams.set('apikey', process.env.MELDAPAY_API_KEY);
  for (const [parameterName, parameterValue] of Object.entries(parameters)) requestUrl.searchParams.set(parameterName, String(parameterValue));
  let meldapayResponse;
  try {
    meldapayResponse = await fetch(requestUrl, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  } catch (error) {
    throw Object.assign(new Error('Meldapay tidak bisa dihubungi.'), { code: 'MELDAPAY_UNREACHABLE' });
  }
  const responseData = await meldapayResponse.json().catch(() => null);
  if (!meldapayResponse.ok || !responseData) {
    console.error('Meldapay menolak request:', { path: apiPath, status: meldapayResponse.status, message: responseData && (responseData.message || responseData.error) });
    throw Object.assign(new Error('Meldapay menolak request.'), { code: 'MELDAPAY_REJECTED', status: meldapayResponse.status });
  }
  return responseData;
}

// -> { invoice_id, amount, fee, total, net_amount, qris_image, qr_string, payment_link, expired_at }
async function createInvoice(amount) {
  const invoice = await callMeldapay('/api/invoice', { amount });
  if (invoice.success !== true || !invoice.invoice_id) {
    console.error('Meldapay gagal membuat invoice:', { message: invoice.message || invoice.error || null });
    throw Object.assign(new Error('Invoice gagal dibuat.'), { code: 'MELDAPAY_INVOICE_FAILED' });
  }
  return invoice;
}

// -> { invoice_id, status: pending | paid | expired, net_amount, ... }
async function readInvoiceStatus(invoiceId) {
  return callMeldapay('/api/invoice/status', { invoice_id: invoiceId });
}

// X-Signature = HMAC-SHA256 hex dari body mentah pakai MELDAPAY_WEBHOOK_SECRET
function isValidWebhookSignature(rawBody, signatureHeader) {
  const webhookSecret = process.env.MELDAPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !Buffer.isBuffer(rawBody)) return false;
  const expectedSignature = Buffer.from(crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex'));
  const givenSignature = Buffer.from(String(signatureHeader || '').trim().toLowerCase());
  return givenSignature.length === expectedSignature.length && crypto.timingSafeEqual(givenSignature, expectedSignature);
}

module.exports = { isConfigured, isSandbox, createInvoice, readInvoiceStatus, isValidWebhookSignature };
