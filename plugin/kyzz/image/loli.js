'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loli",
  category: "Image",
  path: "/api/image/loli",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Loli",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/loli", 'GET', values, cdn);
  }
};
