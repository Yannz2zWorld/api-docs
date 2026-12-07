'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "VCC Generator Options",
  category: "Tools",
  path: "/api/tools/vcc/options",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar negara atau daftar bank yang didukung berdasarkan brand kartu",
  parameters: [{"name":"brand","required":false,"example":"VISA","description":"pilihan: VISA, MASTERCARD, AMERICAN EXPRESS, JCB, DISCOVER, DINERS CLUB INTERNATIONAL"},{"name":"country","required":false,"example":"INDONESIA"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/vcc/options", 'GET', values, cdn);
  }
};
