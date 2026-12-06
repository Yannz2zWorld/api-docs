'use strict';
// Paket Premium: dibuat developer di Dev Panel, dibeli user lewat QRIS Meldapay.
// Saat invoice lunas (webhook atau cek status), masa Premium user ditambah sesuai paket.
const { query } = require('../lib/db');
const meldapayService = require('./meldapayService');
const userService = require('./userService');

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAXIMUM_PENDING_INVOICES = 3;

function describePackage(packageRow) {
  return { id: packageRow.id, name: packageRow.name, price: packageRow.price, durationDays: packageRow.duration_days, active: packageRow.active };
}

function describeInvoice(invoiceRow) {
  return {
    invoiceId: invoiceRow.invoice_id,
    packageName: invoiceRow.package_name,
    durationDays: invoiceRow.duration_days,
    amount: invoiceRow.amount,
    fee: invoiceRow.fee,
    total: invoiceRow.total,
    status: invoiceRow.status,
    qrString: invoiceRow.qr_string,
    qrisImage: invoiceRow.qris_image,
    paymentLink: invoiceRow.payment_link,
    expiredAt: invoiceRow.expired_at,
    paidAt: invoiceRow.paid_at,
    createdAt: invoiceRow.created_at
  };
}

// Premium aktif: tier selain FREE/OWNER yang belum habis, atau developer.
function readPremiumState(userRow) {
  if (userService.isOwnerEmail(userRow.email)) return { isPremium: true, expiresAt: null, isOwner: true };
  const hasPaidTier = userRow.tier && !['FREE', 'OWNER'].includes(userRow.tier);
  const notExpired = !userRow.tier_expires_at || new Date(userRow.tier_expires_at) > new Date();
  return { isPremium: Boolean(hasPaidTier && notExpired), expiresAt: hasPaidTier && notExpired ? userRow.tier_expires_at : null, isOwner: false };
}

async function readUserPremium(userId) {
  const [userRow] = await query('SELECT email, tier, tier_expires_at FROM users WHERE id = $1', [userId]);
  return userRow ? readPremiumState(userRow) : { isPremium: false, expiresAt: null, isOwner: false };
}

// ---------- Paket ----------
async function listPackages(includeInactive = false) {
  const packageRows = await query(
    `SELECT * FROM premium_packages WHERE $1 OR active ORDER BY active DESC, price ASC`,
    [includeInactive]
  );
  return packageRows.map(describePackage);
}

function readPackageProblem(packageInput) {
  const packageName = String(packageInput.name || '').trim();
  const price = Number(packageInput.price);
  const durationDays = Number(packageInput.durationDays);
  if (packageName.length < 2 || packageName.length > 40) return 'Nama paket 2–40 karakter.';
  if (!Number.isInteger(price) || price < 1000 || price > 10000000) return 'Harga harus angka bulat, minimal Rp1.000.';
  if (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 3650) return 'Durasi 1–3650 hari.';
  return '';
}

async function savePackage(packageInput) {
  const packageName = String(packageInput.name).trim();
  if (packageInput.id) {
    if (!UUID_PATTERN.test(packageInput.id)) return null;
    const [packageRow] = await query(
      `UPDATE premium_packages SET name = $2, price = $3, duration_days = $4, active = $5, updated_at = NOW()
        WHERE id = $1 RETURNING *`,
      [packageInput.id, packageName, Number(packageInput.price), Number(packageInput.durationDays), packageInput.active !== false]
    );
    return packageRow ? describePackage(packageRow) : null;
  }
  const [packageRow] = await query(
    'INSERT INTO premium_packages (name, price, duration_days, active) VALUES ($1, $2, $3, $4) RETURNING *',
    [packageName, Number(packageInput.price), Number(packageInput.durationDays), packageInput.active !== false]
  );
  return describePackage(packageRow);
}

// ---------- Invoice ----------
class PremiumError extends Error {
  constructor(statusCode, errorCode, publicMessage) {
    super(publicMessage);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

async function createInvoiceForUser(userId, packageId) {
  if (!meldapayService.isConfigured()) throw new PremiumError(503, 'PAYMENT_NOT_READY', 'Pembayaran belum diatur. Hubungi developer.');
  if (!UUID_PATTERN.test(String(packageId || ''))) throw new PremiumError(400, 'BAD_PACKAGE', 'Paket tidak valid.');
  const [packageRow] = await query('SELECT * FROM premium_packages WHERE id = $1 AND active', [packageId]);
  if (!packageRow) throw new PremiumError(404, 'PACKAGE_NOT_FOUND', 'Paket tidak ditemukan.');
  const [pendingRow] = await query(
    `SELECT count(*)::int AS pending_count FROM meldapay_invoices
      WHERE user_id = $1 AND status = 'pending' AND (expired_at IS NULL OR expired_at > NOW())`,
    [userId]
  );
  if (pendingRow.pending_count >= MAXIMUM_PENDING_INVOICES) {
    throw new PremiumError(429, 'TOO_MANY_PENDING', 'Masih ada tagihan yang belum dibayar. Bayar atau tunggu kedaluwarsa dulu.');
  }
  const invoice = await meldapayService.createInvoice(packageRow.price);
  const [invoiceRow] = await query(
    `INSERT INTO meldapay_invoices (invoice_id, user_id, package_id, package_name, duration_days, amount, fee, total, net_amount,
            qr_string, qris_image, payment_link, expired_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
    [
      String(invoice.invoice_id), userId, packageRow.id, packageRow.name, packageRow.duration_days,
      Number(invoice.amount) || packageRow.price, Number(invoice.fee) || 0, Number(invoice.total) || packageRow.price,
      Number.isFinite(Number(invoice.net_amount)) ? Number(invoice.net_amount) : null,
      invoice.qr_string || null, invoice.qris_image || null, invoice.payment_link || null, invoice.expired_at || null
    ]
  );
  return describeInvoice(invoiceRow);
}

// Tandai lunas dan tambah masa Premium. Satu perintah SQL: aman kalau webhook datang berkali-kali.
async function markInvoicePaid(invoiceId, netAmount) {
  const updatedRows = await query(
    `WITH paid_invoice AS (
       UPDATE meldapay_invoices SET status = 'paid', paid_at = NOW(), net_amount = COALESCE($2, net_amount)
        WHERE invoice_id = $1 AND status <> 'paid'
        RETURNING user_id, duration_days
     )
     UPDATE users SET
            tier = CASE WHEN users.tier = 'OWNER' THEN users.tier ELSE 'PREMIUM' END,
            tier_expires_at = GREATEST(NOW(), COALESCE(CASE WHEN users.tier NOT IN ('FREE', 'OWNER') THEN users.tier_expires_at END, NOW()))
                              + make_interval(days => paid_invoice.duration_days),
            updated_at = NOW()
       FROM paid_invoice WHERE users.id = paid_invoice.user_id
     RETURNING users.id`,
    [invoiceId, Number.isFinite(Number(netAmount)) ? Number(netAmount) : null]
  );
  return updatedRows.length > 0;
}

// Status invoice milik user. Kalau masih pending, ditanyakan langsung ke Meldapay
// (tetap jalan walau webhook belum diatur).
async function readInvoiceForUser(userId, invoiceId) {
  const [invoiceRow] = await query('SELECT * FROM meldapay_invoices WHERE invoice_id = $1 AND user_id = $2', [String(invoiceId).slice(0, 80), userId]);
  if (!invoiceRow) return null;
  if (invoiceRow.status === 'pending') {
    try {
      const meldapayInvoice = await meldapayService.readInvoiceStatus(invoiceRow.invoice_id);
      if (meldapayInvoice.status === 'paid' && Number(meldapayInvoice.amount) === invoiceRow.amount) {
        await markInvoicePaid(invoiceRow.invoice_id, meldapayInvoice.net_amount);
        invoiceRow.status = 'paid';
      } else if (meldapayInvoice.status === 'expired') {
        await query(`UPDATE meldapay_invoices SET status = 'expired' WHERE invoice_id = $1 AND status = 'pending'`, [invoiceRow.invoice_id]);
        invoiceRow.status = 'expired';
      }
    } catch (error) {
      // Meldapay sedang tidak bisa dihubungi: tampilkan status yang tersimpan.
    }
  }
  return describeInvoice(invoiceRow);
}

async function listUserInvoices(userId) {
  const invoiceRows = await query('SELECT * FROM meldapay_invoices WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10', [userId]);
  return invoiceRows.map(describeInvoice);
}

async function listRecentInvoices() {
  const invoiceRows = await query(
    `SELECT meldapay_invoices.*, users.email FROM meldapay_invoices JOIN users ON users.id = meldapay_invoices.user_id
      ORDER BY meldapay_invoices.created_at DESC LIMIT 30`
  );
  return invoiceRows.map((invoiceRow) => ({ ...describeInvoice(invoiceRow), email: invoiceRow.email, netAmount: invoiceRow.net_amount }));
}

async function readIncomeSummary() {
  const [incomeRow] = await query(
    `SELECT count(*) FILTER (WHERE status = 'paid')::int AS paid_count,
            COALESCE(sum(COALESCE(net_amount, amount)) FILTER (WHERE status = 'paid'), 0)::bigint AS paid_total,
            COALESCE(sum(COALESCE(net_amount, amount)) FILTER (WHERE status = 'paid' AND paid_at >= date_trunc('month', NOW())), 0)::bigint AS paid_this_month
       FROM meldapay_invoices`
  );
  return { paidCount: incomeRow.paid_count, paidTotal: Number(incomeRow.paid_total), paidThisMonth: Number(incomeRow.paid_this_month) };
}

module.exports = {
  PremiumError, readPremiumState, readUserPremium, listPackages, readPackageProblem, savePackage,
  createInvoiceForUser, markInvoicePaid, readInvoiceForUser, listUserInvoices, listRecentInvoices, readIncomeSummary
};
