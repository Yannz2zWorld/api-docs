'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Stalker V2 V2",
  category: "Stalker",
  path: "/api/stalker/tiktok-v2-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Intip data profil TikTok lengkap via Tikip.us: User ID, secUid, avatar, estimasi region, tanggal pembuatan akun, histori ubah username/nickname, statistik, dan engagement rate",
  parameters: [{"name":"username","required":true,"example":"mrbeast"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/tiktok-v2", 'GET', values, cdn);
  }
};
