'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Glossy",
  category: "Textpro",
  path: "/api/textpro/glossy",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Glossy dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/glossy", 'GET', values, cdn);
  }
};
