'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Writing",
  category: "Textpro",
  path: "/api/textpro/writing",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Writing dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/writing", 'GET', values, cdn);
  }
};
