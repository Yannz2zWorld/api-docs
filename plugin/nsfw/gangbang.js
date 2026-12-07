'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Gangbang",
  category: "Nsfw",
  path: "/api/nsfw/gangbang",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Gangbang",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/gangbang', 'GET', values, cdn);
  }
};
