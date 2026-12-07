'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Weton Jawa",
  category: "Primbon",
  path: "/api/primbon/weton-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Perhitungan weton, neptu, dan watak kelahiran",
  parameters: [{"name":"tgl","required":true},{"name":"bln","required":true},{"name":"thn","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/weton", 'GET', values, cdn);
  }
};
