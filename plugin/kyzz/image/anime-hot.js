'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anime Hot",
  category: "Image",
  path: "/api/image/anime-hot",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random image anime hot",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/anime-hot", 'GET', values, cdn);
  }
};
