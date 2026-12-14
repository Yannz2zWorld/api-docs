'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Glitch3",
  category: "Textpro",
  path: "/api/textpro/glitch3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Glitch3 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/glitch3", 'GET', values, cdn);
  }
};
