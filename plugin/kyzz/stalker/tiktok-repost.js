'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Repost Viewer",
  category: "Stalker",
  path: "/api/stalker/tiktok-repost",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Lihat video yang di-repost oleh akun TikTok. Tambah param semua=true untuk ambil semua halaman",
  parameters: [{"name":"username","required":true,"example":"dimeh493"},{"name":"semua","required":false,"description":"pilihan: false, true"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/tiktok-repost", 'GET', values, cdn);
  }
};
