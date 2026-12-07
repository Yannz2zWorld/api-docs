'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake NGL Card",
  category: "Canvas",
  path: "/api/canvas/fake-ngl",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar kartu NGL rahasia dengan teks custom",
  parameters: [{"name":"text","required":true,"example":"Gw tuh sebenarnya ultramen"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-ngl", 'GET', values, cdn);
  }
};
