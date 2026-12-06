'use strict';
// Premium (QRIS Meldapay), API key pribadi, dan webhook Meldapay.
const express = require('express');
const QRCode = require('qrcode');
const premiumService = require('../services/premiumService');
const meldapayService = require('../services/meldapayService');
const apiKeyService = require('../services/apiKeyService');
const auditService = require('../services/auditService');
const { query } = require('../lib/db');
const { apiNeedsLogin, apiNeedsOwner } = require('../lib/session');
const { readVisitorIp } = require('../lib/visitor');

const router = express.Router();
const webhookRouter = express.Router();

function sendPremiumError(response, error, next) {
  if (error instanceof premiumService.PremiumError) {
    return response.status(error.statusCode).json({ success: false, error: error.errorCode, message: error.message });
  }
  if (error && String(error.code || '').startsWith('MELDAPAY_')) {
    return response.status(502).json({ success: false, error: error.code, message: 'Pembayaran lagi gangguan. Coba lagi sebentar ya.' });
  }
  next(error);
}

router.use(['/account/premium', '/account/api-key', '/panel/api/premium'], (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

// ---------- User: status Premium, paket, tagihan ----------
router.get('/account/premium', apiNeedsLogin, async (request, response, next) => {
  try {
    response.json({
      success: true,
      paymentReady: meldapayService.isConfigured(),
      sandbox: meldapayService.isSandbox(),
      premium: await premiumService.readUserPremium(request.account.id),
      packages: await premiumService.listPackages(false),
      invoices: await premiumService.listUserInvoices(request.account.id)
    });
  } catch (error) {
    next(error);
  }
});

router.post('/account/premium/invoices', apiNeedsLogin, async (request, response, next) => {
  try {
    const invoice = await premiumService.createInvoiceForUser(request.account.id, request.body && request.body.packageId);
    await auditService.writeAudit({
      actorUserId: request.account.id, action: 'create_invoice', targetType: 'invoice', targetId: invoice.invoiceId,
      metadata: { amount: invoice.amount }, ipAddress: readVisitorIp(request)
    }).catch(() => {});
    response.status(201).json({ success: true, invoice });
  } catch (error) {
    sendPremiumError(response, error, next);
  }
});

router.get('/account/premium/invoices/:invoiceId', apiNeedsLogin, async (request, response, next) => {
  try {
    const invoice = await premiumService.readInvoiceForUser(request.account.id, request.params.invoiceId);
    if (!invoice) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Tagihan tidak ditemukan.' });
    response.json({ success: true, invoice, premium: await premiumService.readUserPremium(request.account.id) });
  } catch (error) {
    next(error);
  }
});

// Gambar QR dibuat sendiri dari qr_string Meldapay (SVG), jadi tidak bergantung ke gambar/halaman Meldapay.
router.get('/account/premium/invoices/:invoiceId/qr.svg', apiNeedsLogin, async (request, response, next) => {
  try {
    const [invoiceRow] = await query(
      'SELECT qr_string FROM meldapay_invoices WHERE invoice_id = $1 AND user_id = $2 AND status = $3',
      [String(request.params.invoiceId).slice(0, 80), request.account.id, 'pending']
    );
    if (!invoiceRow || !invoiceRow.qr_string) return response.status(404).send('QR tidak ditemukan');
    const qrSvg = await QRCode.toString(invoiceRow.qr_string, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
    response.set('Cache-Control', 'private, no-store').type('image/svg+xml').send(qrSvg);
  } catch (error) {
    next(error);
  }
});

// ---------- User: API key ----------
router.get('/account/api-key', apiNeedsLogin, async (request, response, next) => {
  try {
    const activeKey = await apiKeyService.readActiveKey(request.account.id);
    response.json({
      success: true,
      apiKey: activeKey ? { prefix: activeKey.key_prefix, createdAt: activeKey.created_at, lastUsedAt: activeKey.last_used_at } : null
    });
  } catch (error) {
    next(error);
  }
});

router.post('/account/api-key', apiNeedsLogin, async (request, response, next) => {
  try {
    const plainKey = await apiKeyService.makeNewKey(request.account.id);
    await auditService.writeAudit({ actorUserId: request.account.id, action: 'new_api_key', targetType: 'api_key', ipAddress: readVisitorIp(request) }).catch(() => {});
    response.json({ success: true, apiKey: plainKey });
  } catch (error) {
    next(error);
  }
});

// ---------- Dev Panel: paket, tagihan, pemasukan ----------
router.get('/panel/api/premium', apiNeedsOwner, async (request, response, next) => {
  try {
    response.json({
      success: true,
      paymentReady: meldapayService.isConfigured(),
      sandbox: meldapayService.isSandbox(),
      webhookReady: Boolean(process.env.MELDAPAY_WEBHOOK_SECRET),
      packages: await premiumService.listPackages(true),
      invoices: await premiumService.listRecentInvoices(),
      income: await premiumService.readIncomeSummary()
    });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/premium/packages', apiNeedsOwner, async (request, response, next) => {
  try {
    const packageInput = request.body || {};
    const packageProblem = premiumService.readPackageProblem(packageInput);
    if (packageProblem) return response.status(400).json({ success: false, error: 'BAD_PACKAGE', message: packageProblem });
    const savedPackage = await premiumService.savePackage(packageInput);
    if (!savedPackage) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Paket tidak ditemukan.' });
    await auditService.writeAudit({
      actorUserId: request.account.id, action: 'save_package', targetType: 'package', targetId: savedPackage.id, ipAddress: readVisitorIp(request)
    }).catch(() => {});
    response.json({ success: true, package: savedPackage });
  } catch (error) {
    next(error);
  }
});

// ---------- Webhook Meldapay (body mentah untuk cek X-Signature) ----------
webhookRouter.post('/webhooks/meldapay', express.raw({ type: () => true, limit: '64kb' }), async (request, response) => {
  if (!meldapayService.isValidWebhookSignature(request.body, request.get('x-signature'))) {
    return response.status(401).send('Invalid signature');
  }
  let webhookPayload;
  try {
    webhookPayload = JSON.parse(request.body.toString('utf8'));
  } catch {
    return response.status(400).send('Bad JSON');
  }
  try {
    const webhookData = webhookPayload.data || {};
    if (webhookPayload.event === 'deposit.paid' && webhookData.invoice_id) {
      const [invoiceRow] = await query('SELECT amount FROM meldapay_invoices WHERE invoice_id = $1', [String(webhookData.invoice_id).slice(0, 80)]);
      // Tagihan dari aplikasi lain (bukan dari web ini) diabaikan; nominal harus sama.
      if (invoiceRow && Number(webhookData.amount) === invoiceRow.amount) {
        await premiumService.markInvoicePaid(String(webhookData.invoice_id), webhookData.net_amount);
      }
    }
    response.sendStatus(200);
  } catch (error) {
    console.error('Webhook Meldapay gagal diproses:', { code: (error && error.code) || null });
    response.sendStatus(500);
  }
});

module.exports = { router, webhookRouter };
