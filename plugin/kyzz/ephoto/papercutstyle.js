'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - papercutstyle",
  category: "Ephoto",
  path: "/api/ephoto/papercutstyle",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"papercutstyle\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/papercutstyle", 'GET', values, cdn);
  }
};
