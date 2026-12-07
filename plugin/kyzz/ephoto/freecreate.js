'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ephoto - freecreate",
  category: "Ephoto",
  path: "/api/ephoto/freecreate",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat efek text style \"freecreate\" menggunakan ephoto360",
  parameters: [{"name":"text","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ephoto/freecreate", 'GET', values, cdn);
  }
};
