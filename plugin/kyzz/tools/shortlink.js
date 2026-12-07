'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Shortlink Generator",
  category: "Tools",
  path: "/api/tools/shortlink",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat tautan pendek (shortlink) dari URL panjang menggunakan berbagai layanan populer",
  parameters: [{"name":"url","required":true,"example":"https://github.com"},{"name":"service","required":false,"example":"tinyurl","description":"pilihan: tinyurl, isgd, vgd, clckru"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/shortlink", 'GET', values, cdn);
  }
};
