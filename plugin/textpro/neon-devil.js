'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Neon Devil",
  category: "Textpro",
  path: "/api/textpro/neon-devil",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Neon Devil dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/neon-devil", 'GET', values, cdn);
  }
};
