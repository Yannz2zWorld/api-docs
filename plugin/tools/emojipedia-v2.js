'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Emojipedia",
  category: "Tools",
  path: "/api/tools/emojipedia-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Emojipedia.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/emojipedia", 'GET', values, cdn);
  }
};
