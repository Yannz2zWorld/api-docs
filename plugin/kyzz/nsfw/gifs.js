'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gifs",
  category: "Nsfw",
  path: "/api/nsfw/gifs",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Gifs",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/gifs", 'GET', values, cdn);
  }
};
