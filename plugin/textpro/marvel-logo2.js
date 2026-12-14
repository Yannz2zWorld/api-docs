'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Marvel Logo2",
  category: "Textpro",
  path: "/api/textpro/marvel-logo2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Marvel Logo2 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/marvel-logo2", 'GET', values, cdn);
  }
};
