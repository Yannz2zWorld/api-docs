'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Hallowen",
  category: "Textpro",
  path: "/api/textpro/hallowen",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Hallowen dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/hallowen", 'GET', values, cdn);
  }
};
