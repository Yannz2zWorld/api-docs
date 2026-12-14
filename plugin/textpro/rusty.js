'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Rusty",
  category: "Textpro",
  path: "/api/textpro/rusty",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Rusty dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/rusty", 'GET', values, cdn);
  }
};
