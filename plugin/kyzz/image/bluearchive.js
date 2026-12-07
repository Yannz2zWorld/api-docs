'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Blue Archive",
  category: "Image",
  path: "/api/image/bluearchive",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Blue Archive",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/bluearchive", 'GET', values, cdn);
  }
};
