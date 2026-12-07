'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Ovo",
  category: "Canvas",
  path: "/api/canvas/fake-ovo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate gambar saldo fake ovo",
  parameters: [{"name":"amount","required":true,"example":"5000002828","description":"Nominal saldo yang akan ditampilkan"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fake-ovo", 'GET', values, cdn);
  }
};
