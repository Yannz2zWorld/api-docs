'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake OVO Saldo",
  category: "Canvas",
  path: "/api/canvas/fake-ovo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar saldo OVO palsu",
  parameters: [{"name":"saldo","required":true,"example":"5000000"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-ovo", 'GET', values, cdn);
  }
};
