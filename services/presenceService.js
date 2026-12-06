'use strict';
// Info terakhir tiap user (IP, lokasi, baterai, terakhir aktif) untuk Dev Panel.
const { query } = require('../lib/db');

async function savePresence(userId, visitor, battery) {
  const batteryLevel = battery && Number.isFinite(battery.level) ? Math.max(0, Math.min(100, Math.round(battery.level))) : null;
  const batteryCharging = battery && typeof battery.charging === 'boolean' ? battery.charging : null;
  await query(
    `UPDATE users SET last_seen_at = NOW(), last_ip = $2, last_country = $3, last_region = $4,
            last_battery_level = COALESCE($5, last_battery_level),
            last_battery_charging = COALESCE($6, last_battery_charging)
      WHERE id = $1`,
    [userId, visitor.ip || null, visitor.country || null, visitor.region || null, batteryLevel, batteryCharging]
  );
}

module.exports = { savePresence };
