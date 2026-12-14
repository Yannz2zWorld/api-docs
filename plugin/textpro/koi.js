'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Koi",
  category: "Textpro",
  path: "/api/textpro/koi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Koi dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/koi", 'GET', values, cdn);
  }
};
