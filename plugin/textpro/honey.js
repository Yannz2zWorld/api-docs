'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Honey",
  category: "Textpro",
  path: "/api/textpro/honey",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Honey dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/honey", 'GET', values, cdn);
  }
};
