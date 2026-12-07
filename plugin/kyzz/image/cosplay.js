'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cosplay",
  category: "Image",
  path: "/api/image/cosplay",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image cosplay anime",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/cosplay", 'GET', values, cdn);
  }
};
