'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Multi Color",
  category: "Textpro",
  path: "/api/textpro/multi-color",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Multi Color dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/multi-color", 'GET', values, cdn);
  }
};
