'use strict';
// API Dev Panel (khusus OWNER_EMAIL, sekaligus akun CS): ringkasan, user + support, aktivitas, API key buatan dev, endpoint, setelan.
const express = require('express');
const { query } = require('../lib/db');
const userService = require('../services/userService');
const auditService = require('../services/auditService');
const maintenanceService = require('../services/maintenanceService');
const endpointService = require('../services/endpointService');
const healthService = require('../services/healthService');
const { readKyzzQuota } = require('../lib/kyzzProxy');
const premiumService = require('../services/premiumService');
const apiKeyService = require('../services/apiKeyService');
const crypto = require('crypto');
const { apiNeedsOwner } = require('../lib/session');
const { readVisitorIp } = require('../lib/visitor');

const router = express.Router();
router.use('/panel/api', apiNeedsOwner, (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const USERS_PER_PAGE = 50;
const ACTIVITY_PER_PAGE = 50;
const LATEST_ACTIVITY_LIMIT = 100;
const ONLINE_MINUTES = 5;
// kolom user yang dipakai daftar & detail
const USER_SELECT = `SELECT id, public_id, google_id, (password_hash IS NOT NULL) AS has_password, email, name, picture, status,
              created_at, last_seen_at, last_ip, last_country, last_region, last_battery_level, last_battery_charging,
              tier, tier_expires_at, permanent_tier,
              CASE WHEN last_usage_reset = timezone('Asia/Jakarta', NOW())::date THEN daily_usage ELSE 0 END AS usage_today,
              (last_seen_at > NOW() - make_interval(mins => ${ONLINE_MINUTES})) AS is_online
         FROM users`;
// filter daftar user. premium = punya rank permanen, atau rank 30 hari yang masih jalan
const USER_FILTERS = {
  all: 'TRUE',
  premium: `(permanent_tier IS NOT NULL OR (tier IN ('PREMIUM', 'SULTAN', 'SEPUH', 'FREEDOM') AND (tier_expires_at IS NULL OR tier_expires_at > NOW())))`,
  online: `last_seen_at > NOW() - make_interval(mins => ${ONLINE_MINUTES})`,
  banned: `status = 'banned'`
};

function sendBadRequest(response, messageText) {
  return response.status(400).json({ success: false, error: 'BAD_REQUEST', message: messageText });
}

// user target buat aksi support. Akun developer nggak bisa diutak-atik.
async function readSupportTarget(request, response) {
  const userId = request.params.userId;
  if (!UUID_PATTERN.test(userId)) { sendBadRequest(response, 'ID user-nya nggak valid.'); return null; }
  const [targetUser] = await query('SELECT id, email FROM users WHERE id = $1', [userId]);
  if (!targetUser) { response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'User-nya nggak ketemu.' }); return null; }
  if (userService.isOwnerEmail(targetUser.email)) {
    response.status(400).json({ success: false, error: 'OWNER_LOCKED', message: 'Akun developer udah kebuka semua, nggak perlu diubah.' });
    return null;
  }
  return targetUser;
}

function writeSupportAudit(request, action, targetUser, metadata) {
  return auditService.writeAudit({
    actorUserId: request.account.id, action, targetType: 'user', targetId: targetUser.id,
    metadata: { email: targetUser.email, ...metadata }, ipAddress: readVisitorIp(request)
  }).catch(() => {});
}

function describeActivityRow(activityRow) {
  return {
    id: activityRow.id,
    action: activityRow.action,
    email: activityRow.actor_email || '-',
    targetEmail: activityRow.target_email || '',
    targetType: activityRow.target_type || '',
    targetId: activityRow.target_id || '',
    metadata: activityRow.metadata || {},
    ip: activityRow.ip_address || '',
    at: activityRow.created_at
  };
}

function describeUserRow(userRow) {
  return {
    id: userRow.id,
    publicId: userService.publicId(userRow),
    name: userRow.name,
    email: userRow.email,
    picture: userRow.picture || '',
    status: userRow.status,
    loginWith: [userRow.google_id ? 'Google' : '', userRow.has_password ? 'Email' : ''].filter(Boolean).join(' + ') || '-',
    isOwner: userService.isOwnerEmail(userRow.email),
    createdAt: userRow.created_at,
    lastSeenAt: userRow.last_seen_at,
    ip: userRow.last_ip,
    country: userRow.last_country,
    region: userRow.last_region,
    isOnline: userRow.is_online === true,
    premium: premiumService.readPremiumState(userRow),
    usageToday: Number(userRow.usage_today || 0),
    battery: userRow.last_battery_level === null || userRow.last_battery_level === undefined
      ? null
      : { level: Number(userRow.last_battery_level), charging: userRow.last_battery_charging === true }
  };
}

router.get('/panel/api/summary', async (request, response, next) => {
  try {
    const [countRow] = await query(
      `SELECT count(*)::int AS total_users,
              count(*) FILTER (WHERE created_at >= date_trunc('day', NOW()))::int AS new_today,
              count(*) FILTER (WHERE last_seen_at >= NOW() - interval '24 hours')::int AS active_today,
              count(*) FILTER (WHERE status = 'banned')::int AS banned_users
         FROM users`
    );
    const recentActivity = await query(
      `SELECT audit_logs.action, audit_logs.ip_address, audit_logs.created_at, users.email
         FROM audit_logs LEFT JOIN users ON users.id = audit_logs.actor_user_id
        ORDER BY audit_logs.created_at DESC LIMIT 15`
    );
    const maintenanceState = await maintenanceService.state();
    response.json({
      success: true,
      totalUsers: countRow.total_users,
      newToday: countRow.new_today,
      activeToday: countRow.active_today,
      bannedUsers: countRow.banned_users,
      endpointCount: (await endpointService.listEndpoints()).length,
      maintenance: { enabled: maintenanceState.enabled, message: maintenanceState.message },
      announcement: maintenanceState.announcement ? maintenanceState.announcement.message : '',
      recentActivity: recentActivity.map((activityRow) => ({
        action: activityRow.action,
        email: activityRow.email || '-',
        ip: activityRow.ip_address || '',
        at: activityRow.created_at
      }))
    });
  } catch (error) {
    next(error);
  }
});

// semua user, 50 per halaman (offset), bisa cari & filter
router.get('/panel/api/users', async (request, response, next) => {
  try {
    const searchText = String(request.query.search || '').trim().slice(0, 100);
    const filterName = Object.hasOwn(USER_FILTERS, request.query.filter) ? request.query.filter : 'all';
    const pageOffset = Math.max(0, Math.min(Number.parseInt(request.query.offset, 10) || 0, 1000000));
    const searchCondition = `($1 = '' OR email ILIKE '%' || $1 || '%' OR name ILIKE '%' || $1 || '%' OR public_id::text = $1 OR id::text = $1)`;
    const userRows = await query(
      `${USER_SELECT}
        WHERE ${searchCondition} AND ${USER_FILTERS[filterName]}
        ORDER BY last_seen_at DESC NULLS LAST, created_at DESC
        LIMIT $2 OFFSET $3`,
      [searchText, USERS_PER_PAGE + 1, pageOffset]
    );
    const [countRow] = await query(`SELECT count(*)::int AS total FROM users WHERE ${searchCondition} AND ${USER_FILTERS[filterName]}`, [searchText]);
    response.json({
      success: true,
      total: countRow.total,
      hasMore: userRows.length > USERS_PER_PAGE,
      users: userRows.slice(0, USERS_PER_PAGE).map(describeUserRow)
    });
  } catch (error) {
    next(error);
  }
});

// detail 1 user buat CS: data akun, rank, jatah hari ini, pesanan
router.get('/panel/api/users/:userId', async (request, response, next) => {
  try {
    if (!UUID_PATTERN.test(request.params.userId)) return sendBadRequest(response, 'ID user-nya nggak valid.');
    const [userRow] = await query(`${USER_SELECT} WHERE id = $1`, [request.params.userId]);
    if (!userRow) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'User-nya nggak ketemu.' });
    response.json({ success: true, user: describeUserRow(userRow), orders: await premiumService.listUserOrders(userRow.id, 30) });
  } catch (error) {
    next(error);
  }
});

// semua riwayat aktivitas 1 user, dari yang paling baru sampai yang paling lama (50 per halaman).
// Termasuk aksi CS ke user itu & pesanan-pesanan dia.
router.get('/panel/api/users/:userId/activity', async (request, response, next) => {
  try {
    const userId = request.params.userId;
    if (!UUID_PATTERN.test(userId)) return sendBadRequest(response, 'ID user-nya nggak valid.');
    const beforeAt = request.query.beforeAt && !Number.isNaN(Date.parse(request.query.beforeAt)) ? new Date(request.query.beforeAt).toISOString() : null;
    const beforeId = UUID_PATTERN.test(String(request.query.beforeId || '')) ? request.query.beforeId : null;
    const activityRows = await query(
      `SELECT audit_logs.id, audit_logs.action, audit_logs.target_type, audit_logs.target_id, audit_logs.metadata,
              host(audit_logs.ip_address) AS ip_address, audit_logs.created_at, actor.email AS actor_email
         FROM audit_logs LEFT JOIN users actor ON actor.id = audit_logs.actor_user_id
        WHERE (audit_logs.actor_user_id = $1
               OR (audit_logs.target_type = 'user' AND audit_logs.target_id = $1::text)
               OR (audit_logs.target_type = 'order' AND audit_logs.target_id IN (SELECT id FROM premium_orders WHERE user_id = $1)))
          AND ($2::timestamptz IS NULL OR (audit_logs.created_at, audit_logs.id) < ($2::timestamptz, COALESCE($3::uuid, 'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid)))
        ORDER BY audit_logs.created_at DESC, audit_logs.id DESC
        LIMIT $4`,
      [userId, beforeAt, beforeId, ACTIVITY_PER_PAGE + 1]
    );
    const pageRows = activityRows.slice(0, ACTIVITY_PER_PAGE);
    const lastRow = pageRows[pageRows.length - 1];
    response.json({
      success: true,
      activity: pageRows.map(describeActivityRow),
      next: activityRows.length > ACTIVITY_PER_PAGE && lastRow ? { beforeAt: new Date(lastRow.created_at).toISOString(), beforeId: lastRow.id } : null
    });
  } catch (error) {
    next(error);
  }
});

// Add plan manual (misal udah bayar tapi plan nggak muncul). durationDays kosong + permanent = permanen.
router.post('/panel/api/users/:userId/plan', async (request, response, next) => {
  try {
    const planInput = request.body || {};
    const supportReason = String(planInput.reason || '').trim().slice(0, 200);
    if (!premiumService.PACKAGE_TIERS.includes(planInput.tier)) return sendBadRequest(response, 'Pilih rank-nya dulu.');
    const isPermanent = planInput.permanent === true;
    const durationDays = Number(planInput.durationDays);
    if (!isPermanent && (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 3650)) return sendBadRequest(response, 'Durasi 1 sampai 3650 hari.');
    if (supportReason.length < 3) return sendBadRequest(response, 'Tulis alasannya dulu, minimal 3 huruf.');
    const targetUser = await readSupportTarget(request, response);
    if (!targetUser) return;
    await premiumService.grantPlan(targetUser.id, planInput.tier, isPermanent ? null : durationDays);
    await writeSupportAudit(request, 'grant_plan', targetUser, { tier: planInput.tier, durationDays: isPermanent ? null : durationDays, permanent: isPermanent, reason: supportReason });
    response.json({ success: true, premium: await premiumService.readUserPremium(targetUser.id) });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/users/:userId/plan/remove', async (request, response, next) => {
  try {
    const supportReason = String((request.body && request.body.reason) || '').trim().slice(0, 200);
    if (supportReason.length < 3) return sendBadRequest(response, 'Tulis alasannya dulu, minimal 3 huruf.');
    const targetUser = await readSupportTarget(request, response);
    if (!targetUser) return;
    await premiumService.removePlan(targetUser.id);
    await writeSupportAudit(request, 'remove_plan', targetUser, { reason: supportReason });
    response.json({ success: true, premium: await premiumService.readUserPremium(targetUser.id) });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/users/:userId/reset-usage', async (request, response, next) => {
  try {
    const targetUser = await readSupportTarget(request, response);
    if (!targetUser) return;
    await premiumService.resetDailyUsage(targetUser.id);
    await writeSupportAudit(request, 'reset_usage', targetUser, {});
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// keluarin user dari semua perangkat (sesi lama langsung nggak berlaku)
router.post('/panel/api/users/:userId/logout', async (request, response, next) => {
  try {
    const targetUser = await readSupportTarget(request, response);
    if (!targetUser) return;
    await query('UPDATE users SET session_version = session_version + 1, updated_at = NOW() WHERE id = $1', [targetUser.id]);
    await writeSupportAudit(request, 'force_logout', targetUser, {});
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// tab Aktivitas: 100 aktivitas terakhir + siapa yang lagi online. Yang lebih lama dicari per user.
router.get('/panel/api/activity', async (request, response, next) => {
  try {
    const activityRows = await query(
      `SELECT audit_logs.id, audit_logs.action, audit_logs.target_type, audit_logs.target_id, audit_logs.metadata,
              host(audit_logs.ip_address) AS ip_address, audit_logs.created_at, actor.email AS actor_email,
              CASE WHEN audit_logs.target_type = 'user' THEN target_user.email END AS target_email
         FROM audit_logs
         LEFT JOIN users actor ON actor.id = audit_logs.actor_user_id
         LEFT JOIN users target_user ON audit_logs.target_type = 'user' AND target_user.id::text = audit_logs.target_id
        ORDER BY audit_logs.created_at DESC
        LIMIT $1`,
      [LATEST_ACTIVITY_LIMIT]
    );
    const onlineRows = await query(`${USER_SELECT} WHERE ${USER_FILTERS.online} ORDER BY last_seen_at DESC LIMIT 100`);
    const [countRow] = await query(
      `SELECT count(*) FILTER (WHERE last_seen_at >= timezone('Asia/Jakarta', NOW())::date::timestamp AT TIME ZONE 'Asia/Jakarta')::int AS active_today
         FROM users`
    );
    response.json({
      success: true,
      activeToday: countRow.active_today,
      online: onlineRows.map(describeUserRow),
      activity: activityRows.map(describeActivityRow)
    });
  } catch (error) {
    next(error);
  }
});

// blokir / buka blokir. Yang diblokir langsung ke-logout di semua device.
router.post('/panel/api/users/:userId/status', async (request, response, next) => {
  try {
    const userId = request.params.userId;
    const newStatus = request.body && request.body.status;
    if (!UUID_PATTERN.test(userId) || !['active', 'banned'].includes(newStatus)) {
      return response.status(400).json({ success: false, error: 'BAD_REQUEST', message: 'Datanya nggak sesuai.' });
    }
    const [targetUser] = await query('SELECT id, email FROM users WHERE id = $1', [userId]);
    if (!targetUser) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'User-nya nggak ketemu.' });
    if (userService.isOwnerEmail(targetUser.email)) {
      return response.status(400).json({ success: false, error: 'OWNER_LOCKED', message: 'Akun developer nggak bisa diblokir.' });
    }
    await query(
      `UPDATE users SET status = $2,
              banned_at = CASE WHEN $2 = 'banned' THEN NOW() ELSE NULL END,
              session_version = session_version + 1, updated_at = NOW()
        WHERE id = $1`,
      [userId, newStatus]
    );
    await auditService.writeAudit({
      actorUserId: request.account.id, action: newStatus === 'banned' ? 'ban_user' : 'unban_user',
      targetType: 'user', targetId: userId, ipAddress: readVisitorIp(request)
    }).catch(() => {});
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.get('/panel/api/endpoints', async (request, response, next) => {
  try {
    response.json({ success: true, endpoints: await endpointService.listEndpointsForPanel() });
  } catch (error) {
    next(error);
  }
});

function writeEndpointAudit(request, action, endpointPath, metadata) {
  return auditService.writeAudit({
    actorUserId: request.account.id, action, targetType: 'endpoint', targetId: endpointPath,
    metadata: metadata || {}, ipAddress: readVisitorIp(request)
  }).catch(() => {});
}

// edit nama, deskripsi, kategori, plan. Kosong = ikut file.
router.post('/panel/api/endpoints/edit', async (request, response, next) => {
  try {
    const settingInput = request.body || {};
    const settingProblem = endpointService.readEndpointSettingProblem(settingInput);
    if (settingProblem) return sendBadRequest(response, settingProblem);
    await endpointService.saveEndpointSetting(settingInput);
    await writeEndpointAudit(request, 'edit_endpoint', settingInput.path, { requiredTier: settingInput.requiredTier || 'file' });
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// sembunyiin / munculin, hapus / pulihin, atau balikin ke isi file
router.post('/panel/api/endpoints/state', async (request, response, next) => {
  try {
    const endpointPath = String((request.body && request.body.path) || '');
    const stateName = request.body && request.body.state;
    const STATE_ACTIONS = {
      hide: ['hidden', true, 'hide_endpoint'], show: ['hidden', false, 'show_endpoint'],
      delete: ['deleted', true, 'delete_endpoint'], restore: ['deleted', false, 'restore_endpoint']
    };
    if (!endpointService.hasEndpoint(endpointPath)) return sendBadRequest(response, 'Endpoint-nya nggak ketemu.');
    if (stateName === 'reset') {
      await endpointService.resetEndpointSetting(endpointPath);
      await writeEndpointAudit(request, 'reset_endpoint', endpointPath);
      return response.json({ success: true });
    }
    if (!Object.hasOwn(STATE_ACTIONS, stateName)) return sendBadRequest(response, 'Aksinya nggak dikenal.');
    const [flagName, flagValue, auditAction] = STATE_ACTIONS[stateName];
    await endpointService.saveEndpointFlag(endpointPath, flagName, flagValue);
    await writeEndpointAudit(request, auditAction, endpointPath);
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/settings', async (request, response, next) => {
  try {
    const requestBody = request.body || {};
    const maintenanceEnabled = requestBody.maintenanceEnabled === true;
    const maintenanceMessage = String(requestBody.maintenanceMessage || '').trim().slice(0, 300);
    const announceMessage = String(requestBody.announceMessage || '').trim().slice(0, 500);
    await query(
      `UPDATE server_settings SET
              maintenance_since = CASE WHEN $1 AND NOT maintenance_enabled THEN NOW() WHEN $1 THEN maintenance_since ELSE NULL END,
              maintenance_enabled = $1,
              maintenance_message = COALESCE(NULLIF($2, ''), maintenance_message),
              announce_message = NULLIF($3, ''),
              announce_at = CASE WHEN NULLIF($3, '') IS DISTINCT FROM announce_message THEN NOW() ELSE announce_at END,
              updated_at = NOW(), updated_by = $4
        WHERE id = 1`,
      [maintenanceEnabled, maintenanceMessage, announceMessage, request.account.id]
    );
    maintenanceService.invalidate();
    await auditService.writeAudit({
      actorUserId: request.account.id, action: 'update_settings', targetType: 'settings',
      metadata: { maintenanceEnabled }, ipAddress: readVisitorIp(request)
    }).catch(() => {});
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

// ---------- Kesehatan API ----------
// tabel endpoint_health belum ada = migrasi 033 belum jalan
function sendHealthError(response, error, next) {
  if (healthService.isMissingTable(error)) return response.status(503).json({ success: false, error: 'MIGRATION_REQUIRED', message: 'Jalanin migrations/033_endpoint_health.sql dulu ya.' });
  next(error);
}

router.get('/panel/api/health', async (request, response, next) => {
  try {
    const healthReport = await healthService.readHealthReport(await endpointService.listEndpointsForHealth());
    const kyzzQuota = await readKyzzQuota().catch(() => null);
    response.json({ success: true, ...healthReport, kyzzQuota });
  } catch (error) {
    sendHealthError(response, error, next);
  }
});

// sumber backend apiz2z. Isi apikey nggak pernah dikirim, cuma udah diisi atau belum.
const BACKEND_PROVIDERS = [
  { source: 'local', name: 'Lokal (scraper sendiri)', baseUrl: '-', keyEnv: '' },
  { source: 'dinonic', name: 'Dinonic', baseUrl: 'https://api.dinonic.web.id', keyEnv: 'DINONIC_API_KEY' },
  { source: 'nexray', name: 'Nexray', baseUrl: 'https://api.nexray.eu.cc', keyEnv: '' },
  { source: 'kyzz', name: 'Kyzz', baseUrl: 'https://api.kyzzz.xyz', keyEnv: 'KYZZ_API_KEY' },
  { source: 'pitucode', name: 'Pitucode', baseUrl: 'https://api.pitucode.com', keyEnv: 'PITUCODE_API_KEY' },
  { source: 'botcahx', name: 'Botcahx', baseUrl: 'https://api.botcahx.eu.org', keyEnv: 'BOTCAHX_API_KEY' },
  { source: 'siputzx', name: 'Siputzx', baseUrl: 'https://api.siputzx.my.id', keyEnv: '' },
  { source: 'apicloud', name: 'Api-Cloud', baseUrl: 'https://api-cloud.my.id', keyEnv: 'APICLOUD_API_KEY' },
  { source: 'anabot', name: 'Anabot', baseUrl: 'https://anabot.my.id', keyEnv: '' },
  { source: 'somerandom', name: 'Some Random API', baseUrl: 'https://some-random-api.com', keyEnv: '' },
  { source: 'theresav', name: 'Theresav', baseUrl: 'https://api.theresav.eu', keyEnv: 'THERESAV_API_KEY' }
];

router.get('/panel/api/providers', async (request, response, next) => {
  try {
    const healthReport = await healthService.readHealthReport(await endpointService.listEndpointsForHealth());
    const shownPaths = new Set((await endpointService.listEndpoints()).map((endpoint) => endpoint.path));
    const providers = BACKEND_PROVIDERS.map((provider) => ({
      ...provider, keySet: provider.keyEnv ? Boolean(process.env[provider.keyEnv]) : null,
      endpointCount: 0, shownCount: 0, ok: 0, error: 0, userErrors: 0
    }));
    for (const endpoint of healthReport.endpoints) {
      const provider = providers.find((item) => item.source === endpoint.source);
      if (!provider) continue;
      provider.endpointCount += 1;
      if (shownPaths.has(endpoint.path)) provider.shownCount += 1;
      if (endpoint.checkStatus === 'ok') provider.ok += 1;
      if (endpoint.checkStatus === 'error') provider.error += 1;
      if (endpoint.lastErrorFrom === 'user') provider.userErrors += 1;
    }
    response.json({ success: true, providers });
  } catch (error) {
    sendHealthError(response, error, next);
  }
});

// 1 batch cek. Panel manggil berulang sampai remaining 0, runStartedAt dikirim balik biar lanjut dari putaran yang sama.
router.post('/panel/api/health/run', async (request, response, next) => {
  try {
    const givenStartedAt = Number(request.body && request.body.runStartedAt);
    const runStartedAt = givenStartedAt > 0 && givenStartedAt <= Date.now() ? givenStartedAt : Date.now();
    const batchResult = await healthService.runCheckBatch(await endpointService.listEndpointsForHealth(), runStartedAt);
    response.json({ success: true, runStartedAt, ...batchResult });
  } catch (error) {
    sendHealthError(response, error, next);
  }
});

// cron Vercel (tiap 00.00 & 12.00 WIB). Vercel ngirim "Authorization: Bearer CRON_SECRET".
function isCronRequest(request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return false;
  const givenBuffer = Buffer.from(request.get('authorization') || '');
  const expectedBuffer = Buffer.from(`Bearer ${cronSecret}`);
  return givenBuffer.length === expectedBuffer.length && crypto.timingSafeEqual(givenBuffer, expectedBuffer);
}

router.get('/cron/health', async (request, response) => {
  if (!isCronRequest(request)) return response.status(401).json({ success: false, error: 'UNAUTHORIZED' });
  const givenStartedAt = Number(request.query.since);
  const runStartedAt = givenStartedAt > 0 && givenStartedAt <= Date.now() ? givenStartedAt : Date.now();
  try {
    const batchResult = await healthService.runCheckBatch(await endpointService.listEndpointsForHealth(), runStartedAt);
    // masih ada sisa: panggil diri sendiri buat batch berikutnya (nggak ditungguin selesai)
    if (batchResult.remaining > 0) {
      const siteUrl = (process.env.PUBLIC_BASE_URL || 'https://apiz2z.web.id').replace(/\/+$/, '');
      await fetch(`${siteUrl}/cron/health?since=${runStartedAt}`, {
        headers: { authorization: request.get('authorization') },
        signal: AbortSignal.timeout(3000)
      }).catch(() => {});
    }
    response.json({ success: true, runStartedAt, ...batchResult });
  } catch (error) {
    console.error('Cek kesehatan gagal:', error.code || error.message);
    response.status(500).json({ success: false, error: 'HEALTH_CHECK_FAILED' });
  }
});

// ---------- API key buatan dev ----------
// Rank pakai rank paket yang ada. Masa berlaku 0-1000 hari (0 = langsung nggak berlaku) atau permanen.
function readDevKeyDuration(durationInput) {
  if (durationInput.permanent === true) return { durationDays: null };
  const durationDays = Number(durationInput.durationDays);
  if (!Number.isInteger(durationDays) || durationDays < 0 || durationDays > apiKeyService.DEV_KEY_MAXIMUM_DAYS) {
    return { errorText: `Masa berlaku 0 sampai ${apiKeyService.DEV_KEY_MAXIMUM_DAYS} hari, atau centang Permanen.` };
  }
  return { durationDays };
}

function writeDevKeyAudit(request, action, keyId, metadata) {
  return auditService.writeAudit({
    actorUserId: request.account.id, action, targetType: 'api_key', targetId: keyId,
    metadata, ipAddress: readVisitorIp(request)
  }).catch(() => {});
}

router.get('/panel/api/dev-keys', async (request, response, next) => {
  try {
    response.json({ success: true, keys: await apiKeyService.listDevKeys(), maximumDays: apiKeyService.DEV_KEY_MAXIMUM_DAYS });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/dev-keys', async (request, response, next) => {
  try {
    const devKeyInput = request.body || {};
    const customKey = String(devKeyInput.key || '').trim();
    const keyNote = String(devKeyInput.note || '').trim().slice(0, 60);
    if (!premiumService.PACKAGE_TIERS.includes(devKeyInput.tier)) return sendBadRequest(response, 'Pilih rank-nya dulu.');
    if (customKey && !apiKeyService.CUSTOM_KEY_PATTERN.test(customKey)) {
      return sendBadRequest(response, 'Key custom 8-40 karakter: huruf, angka, - atau _.');
    }
    const durationResult = readDevKeyDuration(devKeyInput);
    if (durationResult.errorText) return sendBadRequest(response, durationResult.errorText);
    const plainKey = await apiKeyService.makeDevKey(request.account.id, {
      plainKey: customKey, tier: devKeyInput.tier, durationDays: durationResult.durationDays, note: keyNote
    });
    await writeDevKeyAudit(request, 'make_dev_key', null, { tier: devKeyInput.tier, durationDays: durationResult.durationDays, note: keyNote });
    response.json({ success: true, apiKey: plainKey });
  } catch (error) {
    if (error.code === 'KEY_TAKEN') return response.status(409).json({ success: false, error: 'KEY_TAKEN', message: 'Key itu udah dipakai, coba yang lain.' });
    next(error);
  }
});

router.post('/panel/api/dev-keys/:keyId/duration', async (request, response, next) => {
  try {
    if (!UUID_PATTERN.test(request.params.keyId)) return sendBadRequest(response, 'ID key-nya nggak valid.');
    const durationResult = readDevKeyDuration(request.body || {});
    if (durationResult.errorText) return sendBadRequest(response, durationResult.errorText);
    const isChanged = await apiKeyService.changeDevKeyDuration(request.params.keyId, durationResult.durationDays);
    if (!isChanged) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Key-nya nggak ketemu atau udah dicabut.' });
    await writeDevKeyAudit(request, 'change_dev_key', request.params.keyId, { durationDays: durationResult.durationDays });
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post('/panel/api/dev-keys/:keyId/revoke', async (request, response, next) => {
  try {
    if (!UUID_PATTERN.test(request.params.keyId)) return sendBadRequest(response, 'ID key-nya nggak valid.');
    const isRevoked = await apiKeyService.revokeDevKey(request.params.keyId);
    if (!isRevoked) return response.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Key-nya nggak ketemu atau udah dicabut.' });
    await writeDevKeyAudit(request, 'revoke_dev_key', request.params.keyId, {});
    response.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
