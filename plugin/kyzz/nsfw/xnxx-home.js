'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Home",
  category: "Nsfw",
  path: "/api/nsfw/xnxx/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil video populer/terbaru di halaman utama XNXX",
  parameters: [{"name":"page","required":true,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/xnxx/home", 'GET', values, cdn);
  }
};
