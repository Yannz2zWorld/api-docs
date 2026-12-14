'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Black Pink",
  category: "Textpro",
  path: "/api/textpro/black-pink",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Black Pink dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/black-pink", 'GET', values, cdn);
  }
};
