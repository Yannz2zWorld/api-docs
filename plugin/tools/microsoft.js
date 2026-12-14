'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Microsoft",
  category: "Tools",
  path: "/api/tools/microsoft",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Microsoft.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/microsoft", 'GET', values, cdn);
  }
};
