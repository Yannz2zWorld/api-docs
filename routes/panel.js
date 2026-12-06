'use strict';
// API Dev Panel (khusus OWNER_EMAIL): ringkasan, pengguna, endpoint, pengaturan.
const express = require('express');
const { query } = require('../lib/db');
const userService = require('../services/userService');
const auditService = require('../services/auditService');
const maintenanceService = require('../services/maintenanceService');
const endpointService = require('../services/endpointService');
const { apiNeedsOwner } = require('../lib/session');
const { readVisitorIp } = require('../lib/visitor');

const router = express.Router();
router.use('/panel/api', apiNeedsOwner, (request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
      endpointCount: endpointService.listEndpoints().length,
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

router.get('/panel/api/users', async (request, response, next) => {
  try {
    const searchText = String(request.query.search || '').trim().slice(0, 100);
    const userRows = await query(
      `SELECT id, public_id, google_id, (password_hash IS NOT NULL) AS has_password, email, name, picture, status,
              created_at, last_seen_at, last_ip, last_country, last_region, last_battery_level, last_battery_charging
         FROM users
        WHERE $1 = '' OR email ILIKE '%' || $1 || '%' OR name ILIKE '%' || $1 || '%' OR public_id::text = $1
        ORDER BY last_seen_at DESC NULLS LAST, created_at DESC
        LIMIT 100`,
      [searchText]
    );
    response.json({ success: true, users: userRows.map(describeUserRow) });
  } catch (error) {
    next(error);
  }
});

// Blokir / buka blokir. User yang diblokir langsung ter-logout di semua perangkat.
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

router.get('/panel/api/endpoints', (request, response) => {
  response.json({ success: true, endpoints: endpointService.listEndpoints() });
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

module.exports = router;
