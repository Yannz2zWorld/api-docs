'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Blood",
  category: "Textpro",
  path: "/api/textpro/blood",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Blood dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/blood", 'GET', values, cdn);
  }
};
