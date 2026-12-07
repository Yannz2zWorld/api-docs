'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NPM Search",
  category: "Search",
  path: "/api/search/npm",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari package di NPM registry",
  parameters: [{"name":"query","required":true,"example":"express"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/npm", 'GET', values, cdn);
  }
};
