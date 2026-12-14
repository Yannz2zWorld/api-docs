'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Logo Wolf",
  category: "Textpro",
  path: "/api/textpro/logo-wolf",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Logo Wolf dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "text2", required: true, description: "Teks kedua" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/logo-wolf", 'GET', values, cdn);
  }
};
