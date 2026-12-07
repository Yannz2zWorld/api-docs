'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Neko2",
  category: "Nsfw",
  path: "/api/nsfw/neko2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Neko2",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/neko2", 'GET', values, cdn);
  }
};
