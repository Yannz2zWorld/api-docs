'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Notnot",
  category: "Asupan",
  path: "/api/asupan/notnot",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan notnot",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/notnot", 'GET', values, cdn);
  }
};
