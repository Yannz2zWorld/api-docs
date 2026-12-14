'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "NSFW Opai Anime",
  category: "Nsfw",
  path: "/api/nsfw/opaianime",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get random NSFW Opai Anime image directly as image buffer.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/opaianime', 'GET', values, cdn);
  }
};
