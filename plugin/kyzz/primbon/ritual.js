'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ritual Primbon",
  category: "Primbon",
  path: "/api/primbon/ritual",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Panduan ritual primbon Jawa lengkap: bahan, langkah, pantangan. Kosongkan jenis untuk melihat daftar semua ritual.",
  parameters: [{"name":"jenis","required":false,"example":"pelarislanggar","description":"pilihan: pelarislanggar, tolakbala, pengasihan, hajat, mimpi, rejekinaik"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/ritual", 'GET', values, cdn);
  }
};
