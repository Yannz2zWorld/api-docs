'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Glitch",
  category: "Textpro",
  path: "/api/textpro/glitch-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Glitch dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/glitch", 'GET', values, cdn);
  }
};
