'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Dragonfire",
  category: "Ephoto",
  path: "/api/ephoto/dragonfire",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Dragonfire dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/dragonfire", 'GET', values, cdn);
  }
};
