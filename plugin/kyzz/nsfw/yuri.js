'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Yuri",
  category: "Nsfw",
  path: "/api/nsfw/yuri",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Yuri",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/yuri", 'GET', values, cdn);
  }
};
