'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Batman Logo",
  category: "Textpro",
  path: "/api/textpro/batman-logo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Batman Logo dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/batman-logo", 'GET', values, cdn);
  }
};
