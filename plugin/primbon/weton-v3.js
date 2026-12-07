'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Weton",
  category: "Primbon",
  path: "/api/primbon/weton-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari Weton dari Tanggal Lahir",
  parameters: [{"name":"tanggal","required":true,"example":"1995-08-17","description":"Tanggal lahir format YYYY-MM-DD"}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/v2/weton", 'GET', values, cdn);
  }
};
