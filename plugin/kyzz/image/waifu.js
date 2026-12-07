'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Waifu",
  category: "Image",
  path: "/api/image/waifu",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil gambar waifu (SFW only) secara acak dari nekos.best, jumlah bisa diatur via parameter count",
  parameters: [{"name":"count","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/waifu", 'GET', values, cdn);
  }
};
