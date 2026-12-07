'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Manga",
  category: "Nsfw",
  path: "/api/nsfw/manga",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Manga",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/manga", 'GET', values, cdn);
  }
};
