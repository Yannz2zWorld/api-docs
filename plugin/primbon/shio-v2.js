'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Shio",
  category: "Primbon",
  path: "/api/primbon/shio-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Astrologi Shio dan elemen tahun kelahiran",
  parameters: [{"name":"tahun","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/shio", 'GET', values, cdn);
  }
};
