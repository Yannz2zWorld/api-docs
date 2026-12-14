'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Black Pink2",
  category: "Textpro",
  path: "/api/textpro/black-pink2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Black Pink2 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/black-pink2", 'GET', values, cdn);
  }
};
