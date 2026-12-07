'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Credit Card Validator (Luhn Checksum)",
  category: "Tools",
  path: "/api/tools/vcc/validate",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Validasi nomor kartu kredit menggunakan algoritma Luhn dan deteksi jenis brand / issuing network",
  parameters: [{"name":"card_number","required":false,"example":"4160743097528346"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/vcc/validate", 'GET', values, cdn);
  }
};
