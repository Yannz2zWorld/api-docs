'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Blowjob",
  category: "Nsfw",
  path: "/api/nsfw/blowjob",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random nsfw Blowjob",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/blowjob", 'GET', values, cdn);
  }
};
