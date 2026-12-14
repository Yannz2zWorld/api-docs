'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Horor Blood",
  category: "Textpro",
  path: "/api/textpro/horor-blood",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Horor Blood dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/horor-blood", 'GET', values, cdn);
  }
};
