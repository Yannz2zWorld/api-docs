'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake FF Lobby",
  category: "Canvas",
  path: "/api/canvas/fake-ff",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar lobby Free Fire palsu",
  parameters: [{"name":"username","required":true,"example":"yannz"},{"name":"lobby","required":false,"example":"5"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-ff", 'GET', values, cdn);
  }
};
