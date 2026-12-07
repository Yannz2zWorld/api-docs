'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cum",
  category: "Nsfw",
  path: "/api/nsfw/cum",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Cum",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/cum', 'GET', values, cdn);
  }
};
