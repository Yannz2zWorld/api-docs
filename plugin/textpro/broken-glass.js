'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Broken Glass",
  category: "Textpro",
  path: "/api/textpro/broken-glass",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Broken Glass dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/broken-glass", 'GET', values, cdn);
  }
};
