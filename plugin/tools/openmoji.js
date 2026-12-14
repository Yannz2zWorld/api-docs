'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Openmoji",
  category: "Tools",
  path: "/api/tools/openmoji",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Openmoji.",
  parameters: [
    { name: "emoji", required: true, example: "😀", description: "emoji" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/emoji/openmoji", 'GET', values, cdn);
  }
};
