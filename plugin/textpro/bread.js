'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bread",
  category: "Textpro",
  path: "/api/textpro/bread",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Bread dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/bread", 'GET', values, cdn);
  }
};
