'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kddi",
  category: "Tools",
  path: "/api/tools/kddi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kddi.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/kddi", 'GET', values, cdn);
  }
};
