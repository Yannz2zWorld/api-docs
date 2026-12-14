'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Gore",
  category: "Search",
  path: "/api/search/gore",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gore.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/webzone/gore", 'GET', values, cdn);
  }
};
