'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Neko",
  category: "Image",
  path: "/api/image/neko",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Neko",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/neko", 'GET', values, cdn);
  }
};
