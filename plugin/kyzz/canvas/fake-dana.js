'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake DANA Saldo",
  category: "Canvas",
  path: "/api/canvas/fake-dana",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar saldo DANA palsu",
  parameters: [{"name":"saldo","required":true,"example":"150000"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-dana", 'GET', values, cdn);
  }
};
