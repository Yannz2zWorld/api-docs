'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gold and Glory Stalk",
  category: "Stalker",
  path: "/api/stalker/gng/stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk detail pemain Gold and Glory berdasarkan accountId",
  parameters: [{"name":"id","required":true,"example":"123456"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/gng/stalk", 'GET', values, cdn);
  }
};
