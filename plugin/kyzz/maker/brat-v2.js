'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Brat v2 V2",
  category: "Maker",
  path: "/api/maker/brat-v2-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator gambar teks Brat v2 3-baris (pilihan tema: white, black, green, pink)",
  parameters: [{"name":"text1","required":true,"example":"bego tolol"},{"name":"text2","required":false,"example":"anak hebat"},{"name":"text3","required":false,"example":"goblok banget"},{"name":"theme","required":false,"description":"pilihan: white, black, green, pink"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/brat-v2", 'GET', values, cdn);
  }
};
