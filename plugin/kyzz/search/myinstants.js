'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Myinstants Sound Search",
  category: "Search",
  path: "/api/search/myinstants",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari efek suara / soundboard dari Myinstants",
  parameters: [{"name":"query","required":true,"example":"antek"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/myinstants", 'GET', values, cdn);
  }
};
