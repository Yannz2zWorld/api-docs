'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ninja Logo",
  category: "Textpro",
  path: "/api/textpro/ninja-logo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Ninja Logo dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/ninja-logo", 'GET', values, cdn);
  }
};
