'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Water Color",
  category: "Textpro",
  path: "/api/textpro/water-color",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Water Color dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/water-color", 'GET', values, cdn);
  }
};
