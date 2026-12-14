'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Whatsapp",
  category: "Tools",
  path: "/api/tools/whatsapp",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Whatsapp.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/whatsapp", 'GET', values, cdn);
  }
};
