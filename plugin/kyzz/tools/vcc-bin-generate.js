'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "VCC BIN Pattern Generator",
  category: "Tools",
  path: "/api/tools/vcc/bin-generate",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat nomor kartu kredit uji coba berdasarkan pola BIN custom (misal: 453201xxxxxxxxxx)",
  parameters: [{"name":"bin","required":true,"example":"453201xxxxxxxxxx"},{"name":"amount","required":false,"example":"5","description":"pilihan: 1, 5, 10, 15, 20"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/vcc/bin-generate", 'GET', values, cdn);
  }
};
