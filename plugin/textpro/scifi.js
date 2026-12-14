'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Scifi",
  category: "Textpro",
  path: "/api/textpro/scifi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Scifi dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/scifi", 'GET', values, cdn);
  }
};
