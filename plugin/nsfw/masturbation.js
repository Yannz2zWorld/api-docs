'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Masturbation",
  category: "Nsfw",
  path: "/api/nsfw/masturbation",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Random nsfw Masturbation",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/masturbation', 'GET', values, cdn);
  }
};
