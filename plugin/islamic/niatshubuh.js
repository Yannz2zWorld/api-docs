'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Niat Shubuh",
  category: "Islamic",
  path: "/api/islamic/niatshubuh",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Niat Shubuh (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/niatshubuh", 'GET', values, cdn);
  }
};
