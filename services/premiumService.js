'use strict';
// Paket & pesanan Premium.
// Cara bayar: qris_auto (gateway), qris_manual, gopay, dana.
// Yang manual: user upload bukti, owner Terima/Tolak di Dev Panel.
const crypto = require('crypto');
const { query } = require('../lib/db');
const meldapayService = require('./meldapayService');
const userService = require('./userService');

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// anti spam: maksimal pesanan baru per jam per user
const MAXIMUM_NEW_ORDERS_PER_HOUR = 5;
// status pesanan yang dianggap belum beres. Cuma boleh 1 per user.
const OPEN_ORDER_STATUSES = ['pending', 'checking', 'rejected'];
const MANUAL_ORDER_HOURS = 24;
const PAYMENT_METHODS = ['qris_auto', 'qris_manual', 'gopay', 'dana'];
// rank yang bisa dibeli, urut dari paling rendah
const PACKAGE_TIERS = ['PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM'];
// nama plan yang tampil ke user. Kode di database tetap: SULTAN = Kontolodon 🥶, FREEDOM = yare-yare😎. SEPUH udah nggak dijual.
const TIER_NAMES = { PREMIUM: 'Premium', SULTAN: 'Kontolodon 🥶', SEPUH: 'Sepuh', FREEDOM: 'yare-yare😎' };
// batas request endpoint Premium per hari (reset 00.00 WIB). null = tanpa batas
const DAILY_REQUEST_LIMITS = { PREMIUM: 1000, SULTAN: 10000, SEPUH: 7500, FREEDOM: null };
// durasi yang bisa dipilih buat paket berwaktu (hari). Harganya dihitung per hari dari harga paket.
const DURATION_LIMITS = {
  PREMIUM: { minimumDays: 7, maximumDays: 60 },
  SULTAN: { minimumDays: 7, maximumDays: 60 },
  SEPUH: { minimumDays: 7, maximumDays: 60 },
  FREEDOM: { minimumDays: 14, maximumDays: 60 }
};
const ORDER_CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

class PremiumError extends Error {
  constructor(statusCode, errorCode, publicMessage) {
    super(publicMessage);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

function makeOrderCode() {
  let orderCode = 'YP';
  for (const randomByte of crypto.randomBytes(10)) orderCode += ORDER_CODE_LETTERS[randomByte % ORDER_CODE_LETTERS.length];
  return orderCode;
}

// harga paket berwaktu buat durasi pilihan user: harga per hari x durasi, dibulatin ke atas ke Rp100
function calculatePackagePrice(packageRow, durationDays) {
  if (packageRow.duration_days === null) return packageRow.price;
  return Math.ceil((packageRow.price * durationDays) / packageRow.duration_days / 100) * 100;
}

function describePackage(packageRow) {
  const durationLimit = DURATION_LIMITS[packageRow.tier];
  return {
    id: packageRow.id, name: packageRow.name, tier: packageRow.tier, tierName: TIER_NAMES[packageRow.tier], price: packageRow.price,
    durationDays: packageRow.duration_days, permanent: packageRow.duration_days === null, active: packageRow.active,
    dailyRequestLimit: DAILY_REQUEST_LIMITS[packageRow.tier],
    minimumDays: packageRow.duration_days === null ? null : durationLimit.minimumDays,
    maximumDays: packageRow.duration_days === null ? null : durationLimit.maximumDays
  };
}

function describeOrder(orderRow) {
  return {
    orderId: orderRow.id,
    packageName: orderRow.package_name,
    tier: orderRow.tier,
    tierName: TIER_NAMES[orderRow.tier],
    durationDays: orderRow.duration_days,
    permanent: orderRow.duration_days === null,
    method: orderRow.method,
    amount: orderRow.amount,
    fee: orderRow.fee,
    total: orderRow.total,
    status: orderRow.status,
    hasQrCode: Boolean(orderRow.qr_string),
    rejectReason: orderRow.reject_reason || '',
    cancelledAt: orderRow.cancelled_at || null,
    expiredAt: orderRow.expired_at,
    paidAt: orderRow.paid_at,
    createdAt: orderRow.created_at
  };
}

// ---------- Status Premium ----------
// Rank yang kepake: rank 30 hari yang masih aktif, atau rank permanen, ambil yang lebih tinggi.
// Rank berbayar tanpa tanggal habis (dikasih manual) juga dihitung aktif.
const FREE_STATE = { isPremium: false, tier: 'FREE', tierName: 'Free', expiresAt: null, permanentTier: null, dailyRequestLimit: 0, isOwner: false };

function readTierPosition(tierName) {
  return PACKAGE_TIERS.indexOf(tierName);
}

function readPremiumState(userRow) {
  if (userService.isOwnerEmail(userRow.email)) {
    return { isPremium: true, tier: 'OWNER', tierName: 'Owner', expiresAt: null, permanentTier: null, dailyRequestLimit: null, isOwner: true };
  }
  const timedTierActive = PACKAGE_TIERS.includes(userRow.tier)
    && (!userRow.tier_expires_at || new Date(userRow.tier_expires_at) > new Date());
  const permanentTier = PACKAGE_TIERS.includes(userRow.permanent_tier) ? userRow.permanent_tier : null;
  let activeTier = permanentTier;
  let expiresAt = null;
  if (timedTierActive && readTierPosition(userRow.tier) > readTierPosition(permanentTier)) {
    activeTier = userRow.tier;
    expiresAt = userRow.tier_expires_at || null;
  }
  if (!activeTier) return { ...FREE_STATE };
  return {
    isPremium: true, tier: activeTier, tierName: TIER_NAMES[activeTier], expiresAt, permanentTier,
    permanentTierName: permanentTier ? TIER_NAMES[permanentTier] : null, dailyRequestLimit: DAILY_REQUEST_LIMITS[activeTier], isOwner: false
  };
}

async function readUserPremium(userId) {
  const [userRow] = await query('SELECT email, tier, tier_expires_at, permanent_tier FROM users WHERE id = $1', [userId]);
  return userRow ? readPremiumState(userRow) : { ...FREE_STATE };
}

// key buatan dev: rank & jatah harian ikut key-nya, bukan akun developer
function readKeyPremiumState(keyTier) {
  if (!PACKAGE_TIERS.includes(keyTier)) return { ...FREE_STATE };
  return {
    isPremium: true, tier: keyTier, tierName: TIER_NAMES[keyTier], expiresAt: null, permanentTier: null,
    permanentTierName: null, dailyRequestLimit: DAILY_REQUEST_LIMITS[keyTier], isOwner: false
  };
}

// boleh buka endpoint yang minimal rank-nya requiredTier?
function hasTierAccess(premiumState, requiredTier) {
  if (premiumState.isOwner) return true;
  return premiumState.isPremium && readTierPosition(premiumState.tier) >= readTierPosition(requiredTier);
}

// tambah 1 hitungan request hari ini. Balikin false kalau batas harian udah habis.
async function useDailyRequest(userId, dailyRequestLimit) {
  const usageRows = await query(
    `UPDATE users SET
            daily_usage = CASE WHEN last_usage_reset < timezone('Asia/Jakarta', NOW())::date THEN 1 ELSE daily_usage + 1 END,
            last_usage_reset = timezone('Asia/Jakarta', NOW())::date
      WHERE id = $1
        AND ($2::int IS NULL OR last_usage_reset < timezone('Asia/Jakarta', NOW())::date OR daily_usage < $2::int)
      RETURNING daily_usage`,
    [userId, dailyRequestLimit]
  );
  return usageRows.length > 0;
}

// sama kayak useDailyRequest, tapi dihitung per key (key buatan dev)
async function useKeyDailyRequest(keyId, dailyRequestLimit) {
  const usageRows = await query(
    `INSERT INTO key_quota_counters (api_key_id, usage_date, request_count) VALUES ($1, timezone('Asia/Jakarta', NOW())::date, 1)
     ON CONFLICT (api_key_id, usage_date) DO UPDATE SET request_count = key_quota_counters.request_count + 1, updated_at = NOW()
      WHERE $2::int IS NULL OR key_quota_counters.request_count < $2::int
     RETURNING request_count`,
    [keyId, dailyRequestLimit]
  );
  return usageRows.length > 0;
}

// ---------- Cara bayar ----------
async function readPaymentSettings() {
  const [settingsRow] = await query(
    'SELECT payment_gopay_number, payment_gopay_name, payment_dana_number, payment_dana_name FROM server_settings WHERE id = 1'
  );
  const [qrisImageRow] = await query("SELECT updated_at FROM site_images WHERE name = 'qris_manual'");
  return {
    gopayNumber: (settingsRow && settingsRow.payment_gopay_number) || '',
    gopayName: (settingsRow && settingsRow.payment_gopay_name) || '',
    danaNumber: (settingsRow && settingsRow.payment_dana_number) || '',
    danaName: (settingsRow && settingsRow.payment_dana_name) || '',
    qrisManualUpdatedAt: qrisImageRow ? qrisImageRow.updated_at : null
  };
}

// cara bayar yang muncul cuma yang udah diisi owner
function listAvailableMethods(paymentSettings) {
  return PAYMENT_METHODS.filter((method) => {
    if (method === 'qris_auto') return meldapayService.isConfigured();
    if (method === 'qris_manual') return Boolean(paymentSettings.qrisManualUpdatedAt);
    if (method === 'gopay') return Boolean(paymentSettings.gopayNumber);
    return Boolean(paymentSettings.danaNumber);
  });
}

// tujuan transfer pesanan manual (yang dilihat pembeli)
function describePaymentTarget(method, paymentSettings) {
  if (method === 'gopay') return { number: paymentSettings.gopayNumber, name: paymentSettings.gopayName };
  if (method === 'dana') return { number: paymentSettings.danaNumber, name: paymentSettings.danaName };
  if (method === 'qris_manual') return { qrisVersion: paymentSettings.qrisManualUpdatedAt ? new Date(paymentSettings.qrisManualUpdatedAt).getTime() : 0 };
  return null;
}

function readPaymentSettingsProblem(settingsInput) {
  for (const numberField of ['gopayNumber', 'danaNumber']) {
    const numberText = String(settingsInput[numberField] || '').trim();
    if (numberText && !/^0[0-9]{8,14}$/.test(numberText)) return 'Nomor GoPay/DANA harus angka, diawali 0 (contoh 081234567890).';
  }
  for (const nameField of ['gopayName', 'danaName']) {
    if (String(settingsInput[nameField] || '').trim().length > 60) return 'Nama pemilik maksimal 60 huruf.';
  }
  return '';
}

async function savePaymentSettings(settingsInput) {
  await query(
    `UPDATE server_settings SET payment_gopay_number = NULLIF($1, ''), payment_gopay_name = NULLIF($2, ''),
            payment_dana_number = NULLIF($3, ''), payment_dana_name = NULLIF($4, ''), updated_at = NOW()
      WHERE id = 1`,
    [
      String(settingsInput.gopayNumber || '').trim(), String(settingsInput.gopayName || '').trim(),
      String(settingsInput.danaNumber || '').trim(), String(settingsInput.danaName || '').trim()
    ]
  );
}

async function saveQrisManualImage(image) {
  await query(
    `INSERT INTO site_images (name, mime, size_bytes, data, updated_at) VALUES ('qris_manual', $1, $2, $3, NOW())
     ON CONFLICT (name) DO UPDATE SET mime = EXCLUDED.mime, size_bytes = EXCLUDED.size_bytes, data = EXCLUDED.data, updated_at = NOW()`,
    [image.mime, image.data.length, image.data]
  );
}

async function deleteQrisManualImage() {
  await query("DELETE FROM site_images WHERE name = 'qris_manual'");
}

async function readQrisManualImage() {
  const [imageRow] = await query("SELECT mime, data FROM site_images WHERE name = 'qris_manual'");
  return imageRow || null;
}

// ---------- Paket ----------
async function listPackages(includeInactive = false) {
  const packageRows = await query(`SELECT * FROM premium_packages WHERE $1 OR active
      ORDER BY active DESC, array_position($2::text[], tier), price ASC`,
    [includeInactive, PACKAGE_TIERS]);
  return packageRows.map(describePackage);
}

function readPackageProblem(packageInput) {
  const packageName = String(packageInput.name || '').trim();
  const price = Number(packageInput.price);
  const durationDays = Number(packageInput.durationDays);
  if (packageName.length < 2 || packageName.length > 40) return 'Nama paket 2–40 huruf.';
  if (!PACKAGE_TIERS.includes(packageInput.tier)) return 'Pilih rank-nya: PREMIUM, SULTAN, SEPUH, atau FREEDOM.';
  if (packageInput.permanent === true) {
    if (!Number.isInteger(price) || price < 1000 || price > 10000000) return 'Harga minimal Rp1.000, tanpa titik atau koma.';
    return '';
  }
  if (!Number.isInteger(price) || price < 1000 || price > 10000000) return 'Harga minimal Rp1.000, tanpa titik atau koma.';
  if (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 3650) return 'Durasi 1 sampai 3650 hari.';
  return '';
}

// durasi paket dalam hari, null = permanen
function readPackageDuration(packageInput) {
  return packageInput.permanent === true ? null : Number(packageInput.durationDays);
}

async function savePackage(packageInput) {
  const packageName = String(packageInput.name).trim();
  if (packageInput.id) {
    if (!UUID_PATTERN.test(packageInput.id)) return null;
    const [packageRow] = await query(
      `UPDATE premium_packages SET name = $2, tier = $3, price = $4, duration_days = $5, active = $6, updated_at = NOW()
        WHERE id = $1 RETURNING *`,
      [packageInput.id, packageName, packageInput.tier, Number(packageInput.price), readPackageDuration(packageInput), packageInput.active !== false]
    );
    return packageRow ? describePackage(packageRow) : null;
  }
  const [packageRow] = await query(
    'INSERT INTO premium_packages (name, tier, price, duration_days, active) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [packageName, packageInput.tier, Number(packageInput.price), readPackageDuration(packageInput), packageInput.active !== false]
  );
  return describePackage(packageRow);
}

// ---------- Pesanan ----------
function makeStillOpenError(orderId) {
  const orderText = orderId ? ` (${orderId})` : '';
  return new PremiumError(409, 'ORDER_STILL_OPEN', `Kamu masih punya pesanan${orderText} yang belum beres. Bayar atau batalin dulu ya.`);
}

// pesanan yang belum dibayar / ditolak dan udah lewat waktunya jadi expired
async function expireOldOrders(userId) {
  await query(
    `UPDATE premium_orders SET status = 'expired'
      WHERE user_id = $1 AND status IN ('pending', 'rejected') AND expired_at IS NOT NULL AND expired_at <= NOW()`,
    [userId]
  );
}

async function readOpenOrderRow(userId) {
  const [openOrderRow] = await query(
    'SELECT * FROM premium_orders WHERE user_id = $1 AND status = ANY($2::text[]) ORDER BY created_at DESC LIMIT 1',
    [userId, OPEN_ORDER_STATUSES]
  );
  return openOrderRow || null;
}
// durationDays: pilihan user buat paket berwaktu (dicek sama batas rank-nya), diabaikan buat paket permanen
async function createOrder(userId, packageId, method, durationDays) {
  if (!PAYMENT_METHODS.includes(method)) throw new PremiumError(400, 'BAD_METHOD', 'Pilih cara bayarnya dulu.');
  if (!UUID_PATTERN.test(String(packageId || ''))) throw new PremiumError(400, 'BAD_PACKAGE', 'Paketnya nggak ketemu.');
  const paymentSettings = await readPaymentSettings();
  if (!listAvailableMethods(paymentSettings).includes(method)) throw new PremiumError(400, 'METHOD_OFF', 'Cara bayar ini lagi nggak tersedia.');
  const [packageRow] = await query('SELECT * FROM premium_packages WHERE id = $1 AND active', [packageId]);
  if (!packageRow) throw new PremiumError(404, 'PACKAGE_NOT_FOUND', 'Paketnya nggak ketemu.');
  let orderDays = null;
  if (packageRow.duration_days !== null) {
    const durationLimit = DURATION_LIMITS[packageRow.tier];
    orderDays = durationDays === undefined || durationDays === null || durationDays === '' ? packageRow.duration_days : Number(durationDays);
    if (!Number.isInteger(orderDays) || orderDays < durationLimit.minimumDays || orderDays > durationLimit.maximumDays) {
      throw new PremiumError(400, 'BAD_DURATION', `Durasi ${TIER_NAMES[packageRow.tier]} ${durationLimit.minimumDays}–${durationLimit.maximumDays} hari.`);
    }
  }
  const orderPrice = calculatePackagePrice(packageRow, orderDays);
  const orderPackageName = orderDays === null ? packageRow.name : `${TIER_NAMES[packageRow.tier]} ${orderDays} hari`;
  // jangan sampai beli rank yang nggak nambah apa-apa
  const premiumState = await readUserPremium(userId);
  if (readTierPosition(premiumState.permanentTier) >= readTierPosition(packageRow.tier)) {
    throw new PremiumError(400, 'ALREADY_PERMANENT', `Kamu udah punya ${premiumState.permanentTierName} permanen, pilih plan yang lebih tinggi ya.`);
  }
  // cuma boleh 1 pesanan yang belum beres. Harus dibayar atau dibatalin dulu.
  await expireOldOrders(userId);
  const openOrderRow = await readOpenOrderRow(userId);
  if (openOrderRow) {
    // QR lama mungkin udah lunas / kedaluwarsa di gateway, cek dulu
    await syncGatewayStatus(openOrderRow);
    if (openOrderRow.status === 'expired') {
      await query(`UPDATE premium_orders SET status = 'expired' WHERE id = $1 AND status = 'pending'`, [openOrderRow.id]);
    }
    if (OPEN_ORDER_STATUSES.includes(openOrderRow.status)) throw makeStillOpenError(openOrderRow.id);
  }
  const [recentRow] = await query(
    `SELECT count(*)::int AS order_count FROM premium_orders WHERE user_id = $1 AND created_at > NOW() - interval '1 hour'`,
    [userId]
  );
  if (recentRow.order_count >= MAXIMUM_NEW_ORDERS_PER_HOUR) {
    throw new PremiumError(429, 'TOO_MANY_ORDERS', 'Kebanyakan bikin pesanan. Tunggu sejam lagi ya.');
  }

  const orderValues = {
    orderId: makeOrderCode(), amount: orderPrice, fee: 0, total: orderPrice, netAmount: null,
    gatewayInvoiceId: null, qrString: null, expiredAt: new Date(Date.now() + MANUAL_ORDER_HOURS * 3600 * 1000).toISOString()
  };
  if (method === 'qris_auto') {
    const gatewayInvoice = await meldapayService.createInvoice(orderPrice);
    orderValues.amount = Number(gatewayInvoice.amount) || orderPrice;
    orderValues.fee = Number(gatewayInvoice.fee) || 0;
    orderValues.total = Number(gatewayInvoice.total) || orderPrice;
    orderValues.netAmount = Number.isFinite(Number(gatewayInvoice.net_amount)) ? Number(gatewayInvoice.net_amount) : null;
    orderValues.gatewayInvoiceId = String(gatewayInvoice.invoice_id);
    orderValues.qrString = gatewayInvoice.qr_string || null;
    orderValues.expiredAt = gatewayInvoice.expired_at || null;
  }
  let orderRow;
  try {
    [orderRow] = await query(
      `INSERT INTO premium_orders (id, user_id, package_id, package_name, tier, duration_days, method, amount, fee, total, net_amount,
              gateway_invoice_id, qr_string, expired_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
      [
        orderValues.orderId, userId, packageRow.id, orderPackageName, packageRow.tier, orderDays, method,
        orderValues.amount, orderValues.fee, orderValues.total, orderValues.netAmount,
        orderValues.gatewayInvoiceId, orderValues.qrString, orderValues.expiredAt
      ]
    );
  } catch (error) {
    // 2 request barengan: index unik di database yang nolak yang kedua
    if (error.code === '23505') throw makeStillOpenError(null);
    throw error;
  }
  return describeOrder(orderRow);
}

// Bagian UPDATE users yang dipakai bareng: abis pesanan lunas & Add plan dari Dev Panel.
// Butuh CTE "paid_order" (user_id, tier, duration_days) dan $4 = PACKAGE_TIERS.
// Paket 30 hari: masa aktif nambah. Kalau rank 30 hari yang masih aktif lebih tinggi, rank-nya nggak turun.
// Paket permanen (duration_days NULL): masuk ke permanent_tier (nggak turun juga). Rank 30 hari yang lagi jalan dibiarin sampai habis.
const APPLY_PLAN_SQL = `
     UPDATE users SET
            tier = CASE
                     WHEN users.tier = 'OWNER' OR paid_order.duration_days IS NULL THEN users.tier
                     WHEN users.tier_expires_at > NOW()
                      AND COALESCE(array_position($4::text[], users.tier), 0) > array_position($4::text[], paid_order.tier)
                     THEN users.tier
                     ELSE paid_order.tier
                   END,
            tier_expires_at = CASE
                     WHEN users.tier = 'OWNER' OR paid_order.duration_days IS NULL THEN users.tier_expires_at
                     ELSE GREATEST(NOW(), COALESCE(users.tier_expires_at, NOW())) + make_interval(days => paid_order.duration_days)
                   END,
            permanent_tier = CASE
                     WHEN paid_order.duration_days IS NOT NULL THEN users.permanent_tier
                     WHEN COALESCE(array_position($4::text[], users.permanent_tier), 0) >= array_position($4::text[], paid_order.tier)
                     THEN users.permanent_tier
                     ELSE paid_order.tier
                   END,
            updated_at = NOW()
       FROM paid_order WHERE users.id = paid_order.user_id
     RETURNING users.id`;

// tandai lunas + kasih rank paketnya. Satu query, aman dipanggil berkali-kali (webhook retry).
// Owner (reviewerId diisi) nggak bisa nerima pesanan yang udah dibatalin user.
// Gateway bisa: kalau user tetap bayar QRIS-nya abis batalin, uangnya udah masuk, jadi rank tetap dikasih.
async function markOrderPaid(orderId, netAmount, reviewerId = null) {
  const payableStatuses = reviewerId ? ['pending', 'checking', 'expired'] : ['pending', 'checking', 'expired', 'cancelled'];
  const updatedRows = await query(
    `WITH paid_order AS (
       UPDATE premium_orders SET status = 'paid', paid_at = NOW(), net_amount = COALESCE($2, net_amount, amount), reviewed_by = $3
        WHERE id = $1 AND status = ANY($5::text[])
        RETURNING user_id, duration_days, tier
     )${APPLY_PLAN_SQL}`,
    [orderId, netAmount !== null && netAmount !== undefined && Number.isFinite(Number(netAmount)) ? Number(netAmount) : null, reviewerId, PACKAGE_TIERS, payableStatuses]
  );
  if (updatedRows.length > 0) await announceOrderToGroup(orderId);
  return updatedRows.length > 0;
}

// ---------- Notif grup Telegram ----------
// Tiap pesanan yang lunas dikabarin ke grup (TELEGRAM_GROUP_BOT_TOKEN, TELEGRAM_GROUP_CHAT_ID).
// Nama pembeli disamarkan. Kalau gagal, pesanan tetap jalan.
const METHOD_NAMES = { qris_auto: 'QRIS otomatis', qris_manual: 'QRIS manual', gopay: 'GoPay', dana: 'DANA' };
function escapeHtml(text) {
  return String(text || '').replace(/[&<>]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[character]));
}
function hideBuyerName(name) {
  const buyerName = String(name || 'Pembeli').trim() || 'Pembeli';
  return buyerName.slice(0, Math.min(3, Math.ceil(buyerName.length / 2))) + '***';
}
async function announceOrderToGroup(orderId) {
  const botToken = String(process.env.TELEGRAM_GROUP_BOT_TOKEN || '').trim();
  const chatId = String(process.env.TELEGRAM_GROUP_CHAT_ID || '').trim();
  if (!botToken || !chatId) return false;
  try {
    const orderRow = (await query(
      `SELECT premium_orders.id, premium_orders.package_name, premium_orders.duration_days, premium_orders.amount, premium_orders.method, users.name
         FROM premium_orders JOIN users ON users.id = premium_orders.user_id WHERE premium_orders.id = $1`, [orderId]))[0];
    if (!orderRow) return false;
    const messageText = [
      '🛒 <b>Order baru</b> — apiz2z.web.id',
      `Produk : ${escapeHtml(orderRow.package_name)}${orderRow.duration_days === null ? ' (permanen)' : ''}`,
      `Harga  : Rp${Number(orderRow.amount).toLocaleString('id-ID')}`,
      `Pembeli: ${escapeHtml(hideBuyerName(orderRow.name))}`,
      `Bayar  : ${escapeHtml(METHOD_NAMES[orderRow.method] || orderRow.method)}`,
      `Kode   : ${escapeHtml(orderRow.id)}`
    ].join('\n');
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: messageText, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(5000)
    });
    return response.ok;
  } catch (error) {
    console.error('Notif grup Telegram gagal:', error.message);
    return false;
  }
}

// ---------- Support (Dev Panel) ----------
// Add plan manual, aturannya sama persis kayak beli. durationDays null = permanen.
async function grantPlan(userId, tierName, durationDays) {
  const updatedRows = await query(
    `WITH paid_order AS (SELECT $1::uuid AS user_id, $2::text AS tier, $3::int AS duration_days)${APPLY_PLAN_SQL}`,
    [userId, tierName, durationDays, PACKAGE_TIERS]
  );
  return updatedRows.length > 0;
}

// cabut semua plan, balik ke FREE
async function removePlan(userId) {
  const updatedRows = await query(
    `UPDATE users SET tier = 'FREE', tier_expires_at = NULL, permanent_tier = NULL, updated_at = NOW()
      WHERE id = $1 AND tier <> 'OWNER' RETURNING id`,
    [userId]
  );
  return updatedRows.length > 0;
}

async function resetDailyUsage(userId) {
  await query('UPDATE users SET daily_usage = 0 WHERE id = $1', [userId]);
}

async function markGatewayInvoicePaid(gatewayInvoiceId, paidAmount, netAmount) {
  const [orderRow] = await query('SELECT id, amount FROM premium_orders WHERE gateway_invoice_id = $1', [String(gatewayInvoiceId).slice(0, 80)]);
  // invoice dari app lain diabaikan, nominal harus pas
  if (!orderRow || Number(paidAmount) !== orderRow.amount) return false;
  return markOrderPaid(orderRow.id, netAmount);
}

async function readOrderRow(userId, orderId) {
  const [orderRow] = await query('SELECT * FROM premium_orders WHERE id = $1 AND user_id = $2', [String(orderId).slice(0, 40), userId]);
  return orderRow || null;
}

// QRIS otomatis yang belum lunas dicek langsung ke gateway (jalan walau webhook belum diatur).
// Yang udah dibatalin juga dicek, siapa tau QR-nya keburu dibayar. Balikin true kalau ternyata lunas.
async function syncGatewayStatus(orderRow) {
  if (orderRow.method !== 'qris_auto' || !orderRow.gateway_invoice_id || !['pending', 'cancelled'].includes(orderRow.status)) return false;
  try {
    const gatewayInvoice = await meldapayService.readInvoiceStatus(orderRow.gateway_invoice_id);
    if (gatewayInvoice.status === 'paid' && Number(gatewayInvoice.amount) === orderRow.amount) {
      await markOrderPaid(orderRow.id, gatewayInvoice.net_amount);
      orderRow.status = 'paid';
      return true;
    }
    if (gatewayInvoice.status === 'expired' && orderRow.status === 'pending') orderRow.status = 'expired';
  } catch (error) {
    // gateway down, pakai status yang ada di db
  }
  return false;
}

// pesanan user (sekaligus invoice-nya). Yang belum dibayar / ditolak dan lewat waktu jadi expired.
async function readOrderForUser(userId, orderId) {
  const orderRow = await readOrderRow(userId, orderId);
  if (!orderRow) return null;
  await syncGatewayStatus(orderRow);
  if (['pending', 'rejected'].includes(orderRow.status) && orderRow.expired_at && new Date(orderRow.expired_at) <= new Date()) {
    orderRow.status = 'expired';
  }
  if (orderRow.status === 'expired') {
    await query(`UPDATE premium_orders SET status = 'expired' WHERE id = $1 AND status IN ('pending', 'rejected')`, [orderRow.id]);
  }
  const paymentSettings = await readPaymentSettings();
  return { ...describeOrder(orderRow), target: describePaymentTarget(orderRow.method, paymentSettings) };
}

// batalin pesanan sendiri. Yang buktinya lagi dicek owner nggak bisa dibatalin.
async function cancelOrder(userId, orderId) {
  const orderRow = await readOrderRow(userId, orderId);
  if (!orderRow) throw new PremiumError(404, 'NOT_FOUND', 'Pesanannya nggak ketemu.');
  if (orderRow.status === 'checking') throw new PremiumError(400, 'ORDER_CHECKING', 'Bukti bayarnya lagi dicek, tunggu hasilnya ya.');
  if (!['pending', 'rejected'].includes(orderRow.status)) throw new PremiumError(400, 'ORDER_CLOSED', 'Pesanan ini udah selesai, nggak bisa dibatalin.');
  // QR-nya mungkin udah dibayar, cek dulu sebelum dibatalin
  if (await syncGatewayStatus(orderRow)) {
    throw new PremiumError(400, 'ORDER_ALREADY_PAID', 'Pesanan ini ternyata udah dibayar, jadi nggak dibatalin. Rank kamu udah aktif.');
  }
  const cancelledRows = await query(
    `UPDATE premium_orders SET status = 'cancelled', cancelled_at = NOW()
      WHERE id = $1 AND user_id = $2 AND status IN ('pending', 'rejected') RETURNING id`,
    [orderRow.id, userId]
  );
  if (!cancelledRows.length) throw new PremiumError(409, 'ORDER_CHANGED', 'Status pesanannya baru aja berubah. Refresh dulu ya.');
}

// Dev Panel: cari invoice siapa aja pakai kode pesanan
async function readOrderForOwner(orderId) {
  const [orderRow] = await query('SELECT user_id FROM premium_orders WHERE id = $1', [String(orderId).slice(0, 40)]);
  if (!orderRow) return null;
  const order = await readOrderForUser(orderRow.user_id, orderId);
  const [detailRow] = await query(
    `SELECT users.email, EXISTS (SELECT 1 FROM premium_order_proofs WHERE order_id = $1) AS has_proof
       FROM premium_orders JOIN users ON users.id = premium_orders.user_id WHERE premium_orders.id = $1`,
    [String(orderId).slice(0, 40)]
  );
  return { ...order, email: detailRow.email, hasProof: detailRow.has_proof };
}

async function readOrderQrString(userId, orderId) {
  const orderRow = await readOrderRow(userId, orderId);
  return orderRow && orderRow.status === 'pending' ? orderRow.qr_string : null;
}

async function saveOrderProof(userId, orderId, image) {
  const orderRow = await readOrderRow(userId, orderId);
  if (!orderRow) throw new PremiumError(404, 'NOT_FOUND', 'Pesanannya nggak ketemu.');
  if (orderRow.method === 'qris_auto') throw new PremiumError(400, 'NO_PROOF_NEEDED', 'QRIS otomatis nggak perlu bukti, statusnya dicek sendiri.');
  if (orderRow.status !== 'pending' && orderRow.status !== 'rejected') throw new PremiumError(400, 'ORDER_CLOSED', 'Pesanan ini udah nggak bisa dikirimi bukti.');
  if (orderRow.expired_at && new Date(orderRow.expired_at) <= new Date()) {
    throw new PremiumError(400, 'ORDER_EXPIRED', 'Pesanannya udah kedaluwarsa. Bikin pesanan baru ya.');
  }
  await query(
    `INSERT INTO premium_order_proofs (order_id, mime, size_bytes, data) VALUES ($1, $2, $3, $4)
     ON CONFLICT (order_id) DO UPDATE SET mime = EXCLUDED.mime, size_bytes = EXCLUDED.size_bytes, data = EXCLUDED.data, created_at = NOW()`,
    [orderRow.id, image.mime, image.data.length, image.data]
  );
  // status dicek lagi di sini, biar pesanan yang barengan dibatalin / lunas nggak ketimpa
  const checkingRows = await query(
    `UPDATE premium_orders SET status = 'checking', reject_reason = NULL WHERE id = $1 AND status IN ('pending', 'rejected') RETURNING id`,
    [orderRow.id]
  );
  if (!checkingRows.length) throw new PremiumError(409, 'ORDER_CHANGED', 'Status pesanannya baru aja berubah. Refresh dulu ya.');
}

async function readOrderProof(orderId) {
  const [proofRow] = await query('SELECT mime, data FROM premium_order_proofs WHERE order_id = $1', [String(orderId).slice(0, 40)]);
  return proofRow || null;
}

async function rejectOrder(orderId, rejectReason, reviewerId) {
  const updatedRows = await query(
    `UPDATE premium_orders SET status = 'rejected', reject_reason = $2, reviewed_by = $3,
            expired_at = NOW() + make_interval(hours => $4)
      WHERE id = $1 AND status = 'checking' RETURNING id`,
    [orderId, String(rejectReason || '').trim().slice(0, 200) || 'Bukti bayarnya belum sesuai.', reviewerId, MANUAL_ORDER_HOURS]
  );
  return updatedRows.length > 0;
}

async function listUserOrders(userId, limit = 10) {
  const orderRows = await query('SELECT * FROM premium_orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2', [userId, limit]);
  return orderRows.map(describeOrder);
}

async function listRecentOrders() {
  const orderRows = await query(
    `SELECT premium_orders.*, users.email,
            EXISTS (SELECT 1 FROM premium_order_proofs WHERE premium_order_proofs.order_id = premium_orders.id) AS has_proof
       FROM premium_orders JOIN users ON users.id = premium_orders.user_id
      ORDER BY (premium_orders.status = 'checking') DESC, premium_orders.created_at DESC LIMIT 40`
  );
  return orderRows.map((orderRow) => ({ ...describeOrder(orderRow), email: orderRow.email, hasProof: orderRow.has_proof }));
}

async function readIncomeSummary() {
  const [incomeRow] = await query(
    `SELECT count(*) FILTER (WHERE status = 'paid')::int AS paid_count,
            count(*) FILTER (WHERE status = 'checking')::int AS checking_count,
            COALESCE(sum(COALESCE(net_amount, amount)) FILTER (WHERE status = 'paid'), 0)::bigint AS paid_total,
            COALESCE(sum(COALESCE(net_amount, amount)) FILTER (WHERE status = 'paid' AND paid_at >= date_trunc('month', NOW())), 0)::bigint AS paid_this_month
       FROM premium_orders`
  );
  return {
    paidCount: incomeRow.paid_count, checkingCount: incomeRow.checking_count,
    paidTotal: Number(incomeRow.paid_total), paidThisMonth: Number(incomeRow.paid_this_month)
  };
}

module.exports = {
  PremiumError, PAYMENT_METHODS, PACKAGE_TIERS, TIER_NAMES, readPremiumState, readUserPremium, hasTierAccess, useDailyRequest,
  readKeyPremiumState, useKeyDailyRequest,
  grantPlan, removePlan, resetDailyUsage,
  readPaymentSettings, listAvailableMethods, readPaymentSettingsProblem, savePaymentSettings,
  saveQrisManualImage, deleteQrisManualImage, readQrisManualImage,
  listPackages, readPackageProblem, savePackage,
  createOrder, cancelOrder, markOrderPaid, markGatewayInvoicePaid, readOrderForUser, readOrderForOwner, readOrderQrString,
  saveOrderProof, readOrderProof, rejectOrder, listUserOrders, listRecentOrders, readIncomeSummary
};
