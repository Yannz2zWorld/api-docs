'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatsApp Group Search",
  category: "Search",
  path: "/api/search/wa-group",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari grup WhatsApp publik dari direktori berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"anime"},{"name":"limit","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/wa-group", 'GET', values, cdn);
  }
};
