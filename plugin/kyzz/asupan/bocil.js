'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Bocil",
  category: "Asupan",
  path: "/api/asupan/bocil",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan bocil",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/bocil", 'GET', values, cdn);
  }
};
