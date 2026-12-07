'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Ramalan Jodoh",
  category: "Primbon",
  path: "/api/primbon/ramalanjodoh-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Perhitungan perjodohan berdasarkan tanggal lahir pasangan",
  parameters: [{"name":"nama1","required":true},{"name":"tgl1","required":true},{"name":"bln1","required":true},{"name":"thn1","required":true},{"name":"nama2","required":true},{"name":"tgl2","required":true},{"name":"bln2","required":true},{"name":"thn2","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/ramalanjodoh", 'GET', values, cdn);
  }
};
