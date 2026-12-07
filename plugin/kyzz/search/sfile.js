'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sfile Search V2",
  category: "Search",
  path: "/api/search/sfile-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari file di Sfile.mobi / Sfile.co (dengan halaman & limit 10/halaman)",
  parameters: [{"name":"query","required":true,"example":"whatsapp"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/sfile", 'GET', values, cdn);
  }
};
