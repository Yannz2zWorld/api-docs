'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Grafity Text",
  category: "Textpro",
  path: "/api/textpro/grafity-text",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Grafity Text dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/grafity-text", 'GET', values, cdn);
  }
};
