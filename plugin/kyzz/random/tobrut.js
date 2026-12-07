'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Tobrut",
  category: "Random",
  path: "/api/random/tobrut",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video Tobrut",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/tobrut", 'GET', values, cdn);
  }
};
