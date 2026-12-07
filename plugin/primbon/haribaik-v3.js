'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Hari Baik",
  category: "Primbon",
  path: "/api/primbon/haribaik-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Petung hari baik dan buruk menurut Kamarokam",
  parameters: [{"name":"tgl","required":true},{"name":"bln","required":true},{"name":"thn","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/haribaik", 'GET', values, cdn);
  }
};
