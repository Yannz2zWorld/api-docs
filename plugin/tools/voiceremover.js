'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Voiceremover",
  category: "Tools",
  path: "/api/tools/voiceremover",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Voiceremover.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/voiceremover", 'GET', values, cdn);
  }
};
