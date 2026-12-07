'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Dana",
  category: "Maker",
  path: "/api/maker/fakedana-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate fake tampilan saldo DANA dengan nominal custom",
  parameters: [{"name":"nominal","required":true,"example":"150000","description":"Nominal saldo DANA yang ingin ditampilkan"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fake-dana", 'GET', values, cdn);
  }
};
