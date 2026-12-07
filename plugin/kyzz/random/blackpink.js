'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Blackpink",
  category: "Random",
  path: "/api/random/blackpink",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Blackpink",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/blackpink", 'GET', values, cdn);
  }
};
