'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "NSFW Kasedaiki",
  category: "Nsfw",
  path: "/api/nsfw/kasedaiki",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get random NSFW Kasedaiki image directly as image buffer.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/kasedaiki', 'GET', values, cdn);
  }
};
