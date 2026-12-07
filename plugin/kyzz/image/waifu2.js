'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Waifu 2",
  category: "Image",
  path: "/api/image/waifu2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image Waifu (sumber alternatif)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/waifu2", 'GET', values, cdn);
  }
};
