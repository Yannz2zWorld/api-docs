'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - multicoloredneon",
  category: "Ephoto",
  path: "/api/ephoto/multicoloredneon",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"multicoloredneon\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/multicoloredneon", 'GET', values, cdn);
  }
};
