'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Emojimix",
  category: "Tools",
  path: "/api/tools/emojimix",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Emojimix.",
  parameters: [
    { name: "emoji1", required: true, example: "😀", description: "emoji1" },
    { name: "emoji2", required: true, example: "😀", description: "emoji2" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/emojimix", 'GET', values, cdn);
  }
};
