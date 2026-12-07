'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai",
  category: "Nsfw",
  path: "/api/nsfw/hentai",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Random nsfw Hentai",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/hentai", 'GET', values, cdn);
  }
};
