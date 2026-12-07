'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gold and Glory Search",
  category: "Stalker",
  path: "/api/stalker/gng/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari pemain Gold and Glory berdasarkan nickname",
  parameters: [{"name":"nickname","required":true,"example":"Player"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/gng/search", 'GET', values, cdn);
  }
};
