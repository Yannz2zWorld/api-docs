'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Ass",
  category: "Nsfw",
  path: "/api/nsfw/ass",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Ass",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/ass', 'GET', values, cdn);
  }
};
