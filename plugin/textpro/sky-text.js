'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sky Text",
  category: "Textpro",
  path: "/api/textpro/sky-text",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Sky Text dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/sky-text", 'GET', values, cdn);
  }
};
