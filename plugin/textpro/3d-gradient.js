'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "3d Gradient",
  category: "Textpro",
  path: "/api/textpro/3d-gradient",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek 3d Gradient dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/3d-gradient", 'GET', values, cdn);
  }
};
