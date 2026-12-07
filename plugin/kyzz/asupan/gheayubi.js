'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Gheayubi",
  category: "Asupan",
  path: "/api/asupan/gheayubi",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan gheayubi",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/gheayubi", 'GET', values, cdn);
  }
};
