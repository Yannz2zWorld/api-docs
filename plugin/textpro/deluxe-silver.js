'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Deluxe Silver",
  category: "Textpro",
  path: "/api/textpro/deluxe-silver",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Deluxe Silver dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/deluxe-silver", 'GET', values, cdn);
  }
};
