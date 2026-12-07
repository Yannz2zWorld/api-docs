'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cari Kode Pos",
  category: "Tools",
  path: "/api/tools/kodepost",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari kode pos atau lokasi desa/kecamatan/kota dari Pos Indonesia",
  parameters: [{"name":"kota","required":true,"example":"Bandung"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/kodepost", 'GET', values, cdn);
  }
};
