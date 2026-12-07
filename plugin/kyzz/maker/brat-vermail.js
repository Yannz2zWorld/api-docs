'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Vermeil Brat Image",
  category: "Maker",
  path: "/api/maker/brat-vermail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar meme Vermeil Brat dengan teks custom",
  parameters: [{"name":"text","required":true,"example":"Halo semuanya"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/brat-vermail", 'GET', values, cdn);
  }
};
