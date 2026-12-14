'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Avengers Logo",
  category: "Textpro",
  path: "/api/textpro/avengers-logo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Avengers Logo dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/avengers-logo", 'GET', values, cdn);
  }
};
