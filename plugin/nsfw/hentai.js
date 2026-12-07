'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Hentai",
  category: "Nsfw",
  path: "/api/nsfw/hentai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Hentai",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/hentai', 'GET', values, cdn);
  }
};
