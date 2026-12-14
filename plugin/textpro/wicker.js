'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Wicker",
  category: "Textpro",
  path: "/api/textpro/wicker",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Wicker dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/wicker", 'GET', values, cdn);
  }
};
