'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Joypixels",
  category: "Tools",
  path: "/api/tools/joypixels",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Joypixels.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/joypixels", 'GET', values, cdn);
  }
};
