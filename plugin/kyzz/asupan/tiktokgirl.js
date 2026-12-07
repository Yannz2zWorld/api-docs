'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Tiktokgirl",
  category: "Asupan",
  path: "/api/asupan/tiktokgirl",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan tiktokgirl",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/tiktokgirl", 'GET', values, cdn);
  }
};
