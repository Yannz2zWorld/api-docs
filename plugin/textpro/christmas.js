'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Christmas",
  category: "Textpro",
  path: "/api/textpro/christmas",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Christmas dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/christmas", 'GET', values, cdn);
  }
};
