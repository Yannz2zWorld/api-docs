'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Couplepp",
  category: "Random",
  path: "/api/random/couplepp",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Couplepp acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/randomgambar/couplepp", 'GET', values, cdn);
  }
};
