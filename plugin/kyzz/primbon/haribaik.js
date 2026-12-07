'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hari Baik",
  category: "Primbon",
  path: "/api/primbon/haribaik",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari hari baik berdasarkan keperluan (pernikahan, usaha, pindahrumah, perjalanan, khitan)",
  parameters: [{"name":"keperluan","required":true,"example":"pernikahan","description":"pilihan: pernikahan, usaha, pindahrumah, perjalanan, khitan"},{"name":"mulai","required":false,"example":"2025-01-01"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/haribaik", 'GET', values, cdn);
  }
};
