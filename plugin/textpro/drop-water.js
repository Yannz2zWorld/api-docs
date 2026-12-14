'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Drop Water",
  category: "Textpro",
  path: "/api/textpro/drop-water",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Drop Water dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/drop-water", 'GET', values, cdn);
  }
};
