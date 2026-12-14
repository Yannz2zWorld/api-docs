'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Htc",
  category: "Tools",
  path: "/api/tools/htc",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Htc.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/htc", 'GET', values, cdn);
  }
};
