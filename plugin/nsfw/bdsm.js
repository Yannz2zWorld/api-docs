'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bdsm",
  category: "Nsfw",
  path: "/api/nsfw/bdsm",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Bdsm",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/bdsm', 'GET', values, cdn);
  }
};
