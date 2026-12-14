'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Neon Galaxy",
  category: "Textpro",
  path: "/api/textpro/neon-galaxy",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Neon Galaxy dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/neon-galaxy", 'GET', values, cdn);
  }
};
