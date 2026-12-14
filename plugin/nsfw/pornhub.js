'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pornhub",
  category: "Nsfw",
  path: "/api/nsfw/pornhub",
  method: 'GET',
  premium: true,
  source: 'botcahx',
  description: "Pornhub.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/pornhub", 'GET', values, cdn);
  }
};
