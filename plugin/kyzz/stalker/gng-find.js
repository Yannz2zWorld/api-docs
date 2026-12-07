'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gold and Glory Find",
  category: "Stalker",
  path: "/api/stalker/gng/find",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari dan stalk profil Gold and Glory berdasarkan nickname",
  parameters: [{"name":"nickname","required":true,"example":"Player"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/gng/find", 'GET', values, cdn);
  }
};
