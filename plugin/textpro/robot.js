'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Robot",
  category: "Textpro",
  path: "/api/textpro/robot",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Robot dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/robot", 'GET', values, cdn);
  }
};
