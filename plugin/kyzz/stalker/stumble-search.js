'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys Search",
  category: "Stalker",
  path: "/api/stalker/stumble/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari pemain Stumble Guys berdasarkan username persis",
  parameters: [{"name":"username","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/stumble/search", 'GET', values, cdn);
  }
};
