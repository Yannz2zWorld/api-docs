'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kecocokan Weton",
  category: "Primbon",
  path: "/api/primbon/kecocokan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek kecocokan pasangan berdasarkan weton (Pegat, Ratu, Jodoh, Topo, Tinari, Padu, Sujanan, Pesthi)",
  parameters: [{"name":"tanggal1","required":false,"example":"1995-08-17"},{"name":"tanggal2","required":false,"example":"1997-12-25"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/kecocokan", 'GET', values, cdn);
  }
};
