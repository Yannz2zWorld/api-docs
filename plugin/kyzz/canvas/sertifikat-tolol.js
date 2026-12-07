'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sertifikat Tolol",
  category: "Canvas",
  path: "/api/canvas/sertifikat-tolol",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generator Sertifikat Tolol custom nama/teks",
  parameters: [{"name":"name","required":true,"example":"Pemain Epep Tolol"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/sertifikat-tolol", 'GET', values, cdn);
  }
};
