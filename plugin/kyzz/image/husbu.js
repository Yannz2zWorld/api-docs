'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Husbu",
  category: "Image",
  path: "/api/image/husbu",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image husbu anime",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/husbu", 'GET', values, cdn);
  }
};
