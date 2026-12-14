'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Glue Text",
  category: "Textpro",
  path: "/api/textpro/glue-text",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Glue Text dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/glue-text", 'GET', values, cdn);
  }
};
