'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Joker Logo",
  category: "Textpro",
  path: "/api/textpro/joker-logo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Joker Logo dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/joker-logo", 'GET', values, cdn);
  }
};
