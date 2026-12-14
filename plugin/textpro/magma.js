'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Magma",
  category: "Textpro",
  path: "/api/textpro/magma",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Magma dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/magma", 'GET', values, cdn);
  }
};
