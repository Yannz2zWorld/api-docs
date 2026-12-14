'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Fabric",
  category: "Textpro",
  path: "/api/textpro/fabric",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Fabric dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/fabric", 'GET', values, cdn);
  }
};
