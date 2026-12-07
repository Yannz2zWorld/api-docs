'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "APKMody Downloader",
  category: "Downloader",
  path: "/api/download/apkmody",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil link download file (APK/OBB) dan detail aplikasi/game dari APKMody",
  parameters: [{"name":"url","required":true,"example":"https://apkmody.mobi/games/gta-sa"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/apkmody", 'GET', values, cdn);
  }
};
