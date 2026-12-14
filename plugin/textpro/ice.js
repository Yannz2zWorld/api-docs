'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ice",
  category: "Textpro",
  path: "/api/textpro/ice",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Ice dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/ice", 'GET', values, cdn);
  }
};
