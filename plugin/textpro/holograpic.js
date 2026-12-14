'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Holograpic",
  category: "Textpro",
  path: "/api/textpro/holograpic",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Holograpic dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/holograpic", 'GET', values, cdn);
  }
};
