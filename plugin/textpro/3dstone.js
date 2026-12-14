'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "3dstone",
  category: "Textpro",
  path: "/api/textpro/3dstone",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek 3dstone dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/3dstone", 'GET', values, cdn);
  }
};
