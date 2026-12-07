'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Angka Keberuntungan",
  category: "Primbon",
  path: "/api/primbon/angkaberuntung",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Hitung angka keberuntungan, life path number, expression number, dan soul urge berdasarkan nama + tanggal lahir (numerologi Pythagoras)",
  parameters: [{"name":"nama","required":true,"example":"Wahyu Ramadhan"},{"name":"tanggal","required":true,"example":"1998-03-21"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/angkaberuntung", 'GET', values, cdn);
  }
};
