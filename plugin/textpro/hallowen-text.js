'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Hallowen Text",
  category: "Textpro",
  path: "/api/textpro/hallowen-text",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Hallowen Text dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/hallowen-text", 'GET', values, cdn);
  }
};
