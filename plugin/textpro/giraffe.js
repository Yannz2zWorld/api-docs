'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Giraffe",
  category: "Textpro",
  path: "/api/textpro/giraffe",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Giraffe dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/giraffe", 'GET', values, cdn);
  }
};
