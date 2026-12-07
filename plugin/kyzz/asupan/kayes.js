'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asupan Kayes",
  category: "Asupan",
  path: "/api/asupan/kayes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video asupan kayes",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/asupan/kayes", 'GET', values, cdn);
  }
};
