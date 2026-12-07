'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake FF Girl",
  category: "Canvas",
  path: "/api/canvas/ffgirl",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar lobby Free Fire (female) palsu",
  parameters: [{"name":"username","required":true,"example":"Athar"},{"name":"template","required":false,"description":"pilihan: random, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/ffgirl", 'GET', values, cdn);
  }
};
