'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sokuja Latest Anime",
  category: "Anime",
  path: "/api/anime/sokuja/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan update anime terbaru dan ongoing dari Sokuja",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/sokuja/latest", 'GET', values, cdn);
  }
};
