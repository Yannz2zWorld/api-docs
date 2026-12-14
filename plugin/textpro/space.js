'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Space",
  category: "Textpro",
  path: "/api/textpro/space",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Space dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/space", 'GET', values, cdn);
  }
};
