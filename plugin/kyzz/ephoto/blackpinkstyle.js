'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - blackpinkstyle",
  category: "Ephoto",
  path: "/api/ephoto/blackpinkstyle",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"blackpinkstyle\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/blackpinkstyle", 'GET', values, cdn);
  }
};
