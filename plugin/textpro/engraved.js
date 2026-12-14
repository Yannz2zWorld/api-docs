'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Engraved",
  category: "Textpro",
  path: "/api/textpro/engraved",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Engraved dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/engraved", 'GET', values, cdn);
  }
};
