'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Shota",
  category: "Image",
  path: "/api/image/shota",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image shota anime",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/shota", 'GET', values, cdn);
  }
};
