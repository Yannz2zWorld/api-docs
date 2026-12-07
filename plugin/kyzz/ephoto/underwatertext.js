'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - underwatertext",
  category: "Ephoto",
  path: "/api/ephoto/underwatertext",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"underwatertext\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/underwatertext", 'GET', values, cdn);
  }
};
