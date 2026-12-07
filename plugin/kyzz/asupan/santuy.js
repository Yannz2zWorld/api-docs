'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Santuy",
  category: "Asupan",
  path: "/api/asupan/santuy",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan santuy",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/santuy", 'GET', values, cdn);
  }
};
