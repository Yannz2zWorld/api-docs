'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Larva",
  category: "Textpro",
  path: "/api/textpro/larva",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Larva dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/larva", 'GET', values, cdn);
  }
};
