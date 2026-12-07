'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - flag3dtext",
  category: "Ephoto",
  path: "/api/ephoto/flag3dtext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"flag3dtext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/flag3dtext", 'GET', values, cdn);
  }
};
