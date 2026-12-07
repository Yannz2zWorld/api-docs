'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ayat Kursi",
  category: "Islamic",
  path: "/api/islamic/ayat-kursi",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Teks lengkap Ayat Kursi (QS. Al-Baqarah: 255) beserta latin dan terjemahan",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/ayat-kursi", 'GET', values, cdn);
  }
};
