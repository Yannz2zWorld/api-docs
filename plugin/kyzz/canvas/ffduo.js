'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake FF Duo",
  category: "Canvas",
  path: "/api/canvas/ffduo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar lobby duo Free Fire palsu",
  parameters: [{"name":"user1","required":true,"example":"Athar"},{"name":"user2","required":true,"example":"Rina"},{"name":"template","required":false,"description":"pilihan: random, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/ffduo", 'GET', values, cdn);
  }
};
