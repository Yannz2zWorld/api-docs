'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Ukhty",
  category: "Asupan",
  path: "/api/asupan/ukhty",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan ukhty",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/ukhty", 'GET', values, cdn);
  }
};
