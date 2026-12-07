'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Andin",
  category: "Random",
  path: "/api/random/andin",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random video  Andin",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/andin", 'GET', values, cdn);
  }
};
