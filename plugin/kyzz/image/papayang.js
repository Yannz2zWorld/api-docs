'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Papayang",
  category: "Image",
  path: "/api/image/papayang",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Papayang (SFW, AI generated)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/papayang", 'GET', values, cdn);
  }
};
