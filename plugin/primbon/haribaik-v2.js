'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Haribaik",
  category: "Primbon",
  path: "/api/primbon/haribaik-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek Hari Baik untuk Acara Berdasarkan Weton",
  parameters: [{"name":"tanggal","required":true,"example":"1995-08-17","description":"Tanggal lahir format YYYY-MM-DD"},{"name":"acara","required":true,"example":"pernikahan","description":"Jenis acara yang ingin dicek"}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/v2/haribaik", 'GET', values, cdn);
  }
};
