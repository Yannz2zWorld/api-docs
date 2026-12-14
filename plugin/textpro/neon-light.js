'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Neon Light",
  category: "Textpro",
  path: "/api/textpro/neon-light",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Neon Light dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/neon-light", 'GET', values, cdn);
  }
};
