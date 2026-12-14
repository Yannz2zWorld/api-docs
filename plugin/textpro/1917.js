'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "1917",
  category: "Textpro",
  path: "/api/textpro/1917",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek 1917 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/1917", 'GET', values, cdn);
  }
};
