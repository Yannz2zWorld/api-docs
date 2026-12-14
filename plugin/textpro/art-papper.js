'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Art Papper",
  category: "Textpro",
  path: "/api/textpro/art-papper",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Art Papper dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/art-papper", 'GET', values, cdn);
  }
};
