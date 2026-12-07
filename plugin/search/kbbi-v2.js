'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "KBBI (Kamus Besar Bahasa Indonesia)",
  category: "Search",
  path: "/api/search/kbbi-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari arti kata, ejaan, kelas kata (nomina, verba, adjektiva), dan definisi resmi dalam KBBI",
  parameters: [{"name":"kata","required":false,"example":"integritas"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/kbbi", 'GET', values, cdn);
  }
};
