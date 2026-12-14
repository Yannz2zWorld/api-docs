'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Logo Wolf2",
  category: "Textpro",
  path: "/api/textpro/logo-wolf2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Logo Wolf2 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/logo-wolf2", 'GET', values, cdn);
  }
};
