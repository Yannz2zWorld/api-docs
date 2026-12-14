'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Valentine",
  category: "Textpro",
  path: "/api/textpro/valentine",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Valentine dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/valentine", 'GET', values, cdn);
  }
};
