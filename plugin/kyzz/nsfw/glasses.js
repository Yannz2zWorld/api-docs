'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Glasses",
  category: "Nsfw",
  path: "/api/nsfw/glasses",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Glasses",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/glasses", 'GET', values, cdn);
  }
};
