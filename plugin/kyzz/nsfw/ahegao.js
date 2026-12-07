'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ahegao",
  category: "Nsfw",
  path: "/api/nsfw/ahegao",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Ahegao",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/ahegao", 'GET', values, cdn);
  }
};
