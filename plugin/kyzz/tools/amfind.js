'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Alight Motion Finder",
  category: "Tools",
  path: "/api/tools/amfind",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari & ekstrak link preset Alight Motion (AM) dari komentar video TikTok",
  parameters: [{"name":"url","required":true,"example":"https://vt.tiktok.com/ZSbHnpaX6/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/amfind", 'GET', values, cdn);
  }
};
