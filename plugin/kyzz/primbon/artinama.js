'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Arti Nama V2",
  category: "Primbon",
  path: "/api/primbon/artinama-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari arti/makna sebuah nama (primbon)",
  parameters: [{"name":"nama","required":true,"example":"Wahyu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/artinama", 'GET', values, cdn);
  }
};
