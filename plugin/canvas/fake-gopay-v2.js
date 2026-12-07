'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Gopay",
  category: "Canvas",
  path: "/api/canvas/fake-gopay-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate Fake saldo Gopay",
  parameters: [{"name":"saldo","required":true,"example":"890","description":"Saldo utama"},{"name":"koin","required":true,"example":"159","description":"Jumlah koin"},{"name":"terpakai","required":true,"example":"0","description":"Nominal terpakai"},{"name":"bulan","required":true,"example":"Mei","description":"Nama bulan"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fake-gopay", 'GET', values, cdn);
  }
};
