'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - neonglitch",
  category: "Ephoto",
  path: "/api/ephoto/neonglitch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"neonglitch\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/neonglitch", 'GET', values, cdn);
  }
};
