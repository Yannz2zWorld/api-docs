'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Panrika",
  category: "Asupan",
  path: "/api/asupan/panrika",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan panrika",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/panrika", 'GET', values, cdn);
  }
};
