'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Stroberi",
  category: "Textpro",
  path: "/api/textpro/stroberi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Stroberi dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/stroberi", 'GET', values, cdn);
  }
};
