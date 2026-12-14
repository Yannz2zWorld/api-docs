'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Thunder2",
  category: "Textpro",
  path: "/api/textpro/thunder2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Thunder2 dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/thunder2", 'GET', values, cdn);
  }
};
