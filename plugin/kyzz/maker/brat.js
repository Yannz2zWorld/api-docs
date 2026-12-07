'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Brat Generator V2",
  category: "Maker",
  path: "/api/maker/brat-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator gambar teks estetik gaya Brat album (pilihan tema warna: white, black, green, pink)",
  parameters: [{"name":"text","required":true,"example":"Kyu femboy"},{"name":"theme","required":false,"description":"pilihan: white, black, green, pink"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/brat", 'GET', values, cdn);
  }
};
