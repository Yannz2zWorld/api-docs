'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Vintage",
  category: "Textpro",
  path: "/api/textpro/vintage",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Vintage dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/vintage", 'GET', values, cdn);
  }
};
