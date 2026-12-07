'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - galaxywallpaper",
  category: "Ephoto",
  path: "/api/ephoto/galaxywallpaper",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"galaxywallpaper\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/galaxywallpaper", 'GET', values, cdn);
  }
};
