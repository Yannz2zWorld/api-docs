'use strict';
// Premium: paket, pesanan (QRIS otomatis/manual, GoPay, DANA), bukti bayar,
// API key, dan webhook QRIS otomatis.
const express = require('express');
const QRCode = require('qrcode');
const premiumService = require('../services/premiumService');
const meldapayService = require('../services/meldapayService');
const apiKeyService = require('../services/apiKeyService');
const auditService = require('../services/auditService');
const { readImageDataUrl } = require('../lib/imageData');
const { apiNeedsLogin, apiNeedsOwner } = require('../lib/session');
const { readVisitorIp } = require('../lib/visitor');

const router = express.Router();
const webhookRouter = express.Router();

// route yang nerima gambar (bukti bayar, QRIS manual), body JSON boleh sampai 2 MB
const LARGE_BODY_PATHS = /^\/(account\/premium\/orders\/[A-Z0-9]{1,40}\/proof|panel\/api\/premium\/qris-manual)$/;

function sendPremiumError(response, error, next) {
  if (error instanceof premiumService.PremiumError) {
    return response.status(error.statusCode).json({ success: false, error: error.errorCode, message: error.message });
  }
  if (error && String(error.code || '').startsWith('MELDAPAY_')) {
    return response.status(502).json({ success: false, error: 'PAYMENT_GATEWAY_ERROR', message: 'QRIS otomatis lagi gangguan. Coba bentar lagi, atau pilih cara bayar lain.' });
  }
  next(error);
}

function sendImage(response, imageRow) {
  if (!imageRow) return response.status(404).send('Gambar nggak ada');
  response.set('Cache-Control', 'private, no-store').type(imageRow.mime).send(imageRow.data);
}

function writeAudit(request, action, targetType, targetId, metadata) {
  return auditService.writeAudit({
    actorUserId: request.account.id, action, targetType, targetId, metadata: metadata || {}, ipAddress: readVisitorIp(request)
  }).catch(() => {});
}

router.use(['/account/premium', '/account/api-key', '/panel/api/premium'], (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

// ---------- User: status, paket, pesanan ----------
router.get('/account/premium', apiNeedsLogin, async (request, response, next) => {
  try {
    const paymentSettings = await premiumService.readPaymentSettings();
    response.json({
      success: true,
      premium: await premiumService.readUserPremium(request.account.id),
      packages: await premiumService.listPackages(false),
      methods: premiumService.listAvailableMethods(paymentSettings),
      testMode: meldapayService.isSandbox(),
      orders: await premiumService.listUserOrders(request.account.id)
    });
  } catch (error) {
    next(error);
  }
});

router.post('/account/premium/orders', apiNeedsLogin, async (request, response, next) => {
  try {
    const requestBody = request.body || {};
    const order = await premiumService.createOrder(request.account.id, requestBody.packageId, requestBody.method, requestBody.durationDays);
    await writeAudit(request, 'create_order', 'order', order.orderId, { amount: order.amount, method: order.method });
    response.status(201).json({ success: true, order: await premiumService.readOrderForUser(request.account.id, order.orderId) });
  } catch (error) {
    sendPremiumError(response, error, next);
  }
});

// kode pesanan diketik user (Cek invoice): huruf kecil & spasi dirapihin
function readOrderCode(request) {
  return String(request.params.orderId || '').trim().toUpperCase().slice(0, 40);
}

// detail pesanan = invoice. Cuma invoice punya sendiri.
router.get('/account/premium/orders/:orderId', apiNeedsLogin, async (request, response, next) => {
  try {
    const order = await premiumService.readOrderForUser(request.account.id, readOrderCode(request));
    if (!order) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Pesanannya nggak ketemu.' });
    response.json({ success: true, order, premium: await premiumService.readUserPremium(request.account.id) });
  } catch (error) {
    next(error);
  }
});

router.post('/account/premium/orders/:orderId/cancel', apiNeedsLogin, async (request, response, next) => {
  try {
    const orderCode = readOrderCode(request);
    await premiumService.cancelOrder(request.account.id, orderCode);
    await writeAudit(request, 'cancel_order', 'order', orderCode);
    response.json({ success: true, order: await premiumService.readOrderForUser(request.account.id, orderCode) });
  } catch (error) {
    sendPremiumError(response, error, next);
  }
});

// QR digambar sendiri dari qr_string gateway
router.get('/account/premium/orders/:orderId/qr.svg', apiNeedsLogin, async (request, response, next) => {
  try {
    const qrString = await premiumService.readOrderQrString(request.account.id, request.params.orderId);
    if (!qrString) return response.status(404).send('QR nggak ada');
    const qrSvg = await QRCode.toString(qrString, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
    response.set('Cache-Control', 'private, no-store').type('image/svg+xml').send(qrSvg);
  } catch (error) {
    next(error);
  }
});

router.post('/account/premium/orders/:orderId/proof', apiNeedsLogin, async (request, response, next) => {
  try {
    const image = readImageDataUrl(request.body && request.body.image);
    if (image.problem) return response.status(400).json({ success: false, error: 'BAD_IMAGE', message: image.problem });
    await premiumService.saveOrderProof(request.account.id, request.params.orderId, image);
    await writeAudit(request, 'send_proof', 'order', request.params.orderId);
    response.json({ success: true, order: await premiumService.readOrderForUser(request.account.id, request.params.orderId) });
  } catch (error) {
    sendPremiumError(response, error, next);
  }
});

router.get('/account/premium/qris-manual', apiNeedsLogin, async (request, response, next) => {
  try {
    sendImage(response, await premiumService.readQrisManualImage());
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
      premium: await premiumService.readUserPremium(request.account.id),
      apiKey: activeKey ? { prefix: activeKey.prefix, plainKey: activeKey.plainKey, createdAt: activeKey.createdAt, lastUsedAt: activeKey.lastUsedAt } : null
    });
  } catch (error) {
    next(error);
  }
});

router.post('/account/api-key', apiNeedsLogin, async (request, response, next) => {
  try {
    const plainKey = await apiKeyService.makeNewKey(request.account.id);
    await writeAudit(request, 'new_api_key', 'api_key', null);
    response.json({ success: true, apiKey: plainKey });
  } catch (error) {
    next(error);
  }
});

// ---------- Dev Panel ----------
router.get('/panel/api/premium', apiNeedsOwner, async (request, response, next) => {
  try {
    const paymentSettings = await premiumService.readPaymentSettings();
    response.json({
      success: true,
      qrisAutoReady: meldapayService.isConfigured(),
      qrisAutoWebhookReady: Boolean(process.env.MELDAPAY_WEBHOOK_SECRET),
      testMode: meldapayService.isSandbox(),
      paymentSettings,
      methods: premiumService.listAvailableMethods(paymentSettings),
      packages: await premiumService.listPackages(true),
      orders: await premiumService.listRecentOrders(),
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
    if (!savedPackage) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Paketnya nggak ketemu.' });
    await writeAudit(request, 'save_package', 'package', savedPackage.id);
    response.json({ success: true, package: savedPackage });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/premium/payment-settings', apiNeedsOwner, async (request, response, next) => {
  try {
    const settingsInput = request.body || {};
    const settingsProblem = premiumService.readPaymentSettingsProblem(settingsInput);
    if (settingsProblem) return response.status(400).json({ success: false, error: 'BAD_SETTINGS', message: settingsProblem });
    await premiumService.savePaymentSettings(settingsInput);
    await writeAudit(request, 'save_payment_settings', 'settings', null);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.get('/panel/api/premium/qris-manual', apiNeedsOwner, async (request, response, next) => {
  try {
    sendImage(response, await premiumService.readQrisManualImage());
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/premium/qris-manual', apiNeedsOwner, async (request, response, next) => {
  try {
    const image = readImageDataUrl(request.body && request.body.image);
    if (image.problem) return response.status(400).json({ success: false, error: 'BAD_IMAGE', message: image.problem });
    await premiumService.saveQrisManualImage(image);
    await writeAudit(request, 'save_qris_manual', 'settings', null);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.delete('/panel/api/premium/qris-manual', apiNeedsOwner, async (request, response, next) => {
  try {
    await premiumService.deleteQrisManualImage();
    await writeAudit(request, 'delete_qris_manual', 'settings', null);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.get('/panel/api/premium/orders/:orderId/proof', apiNeedsOwner, async (request, response, next) => {
  try {
    sendImage(response, await premiumService.readOrderProof(request.params.orderId));
  } catch (error) {
    next(error);
  }
});

// Dev Panel: Cek invoice siapa aja
router.get('/panel/api/premium/orders/:orderId', apiNeedsOwner, async (request, response, next) => {
  try {
    const order = await premiumService.readOrderForOwner(readOrderCode(request));
    if (!order) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Invoice dengan kode itu nggak ada.' });
    response.json({ success: true, order });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/premium/orders/:orderId/approve', apiNeedsOwner, async (request, response, next) => {
  try {
    const approved = await premiumService.markOrderPaid(String(request.params.orderId).slice(0, 40), null, request.account.id);
    if (!approved) return response.status(400).json({ success: false, error: 'ORDER_CLOSED', message: 'Pesanan ini udah diproses sebelumnya.' });
    await writeAudit(request, 'approve_order', 'order', request.params.orderId);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/premium/orders/:orderId/reject', apiNeedsOwner, async (request, response, next) => {
  try {
    const rejected = await premiumService.rejectOrder(String(request.params.orderId).slice(0, 40), request.body && request.body.reason, request.account.id);
    if (!rejected) return response.status(400).json({ success: false, error: 'ORDER_CLOSED', message: 'Pesanan ini lagi nggak nunggu dicek.' });
    await writeAudit(request, 'reject_order', 'order', request.params.orderId);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// Toko ys-digital.store dan CDN pakai akun Meldapay yang sama, jadi webhook mereka masuk ke sini.
// Yang bukan pesanan apiz2z diteruskan (cuma invoice_id). Mereka cek ulang sendiri ke Meldapay,
// jadi terusan ini nggak bisa dipakai buat bikin pesanan palsu jadi lunas.
const PAID_INVOICE_FORWARD_URLS = ['https://ys-digital.store/webhooks/meldapay', 'https://cdn.yann-ajah.web.id/api/keys/meldapay-paid'];
async function forwardPaidInvoice(invoiceId) {
  await Promise.all(PAID_INVOICE_FORWARD_URLS.map(forwardUrl =>
    fetch(forwardUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ invoice_id: invoiceId }),
      signal: AbortSignal.timeout(8000)
    }).catch(error => console.error('Terusan webhook gagal:', forwardUrl, error.message))
  ));
}

// ---------- Webhook QRIS otomatis (body mentah buat cek X-Signature) ----------
webhookRouter.post('/webhooks/payment', express.raw({ type: () => true, limit: '64kb' }), async (request, response) => {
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
      const isOurOrder = await premiumService.markGatewayInvoicePaid(webhookData.invoice_id, webhookData.amount, webhookData.net_amount);
      if (!isOurOrder) await forwardPaidInvoice(String(webhookData.invoice_id));
    }
    response.sendStatus(200);
  } catch (error) {
    console.error('Webhook pembayaran gagal diproses:', { code: (error && error.code) || null });
    response.sendStatus(500);
  }
});

module.exports = { router, webhookRouter, LARGE_BODY_PATHS };
