'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Natural Leaves",
  category: "Textpro",
  path: "/api/textpro/natural-leaves",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Natural Leaves dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/natural-leaves", 'GET', values, cdn);
  }
};
