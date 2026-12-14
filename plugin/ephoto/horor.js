'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Horor",
  category: "Ephoto",
  path: "/api/ephoto/horor",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Horor dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/horor", 'GET', values, cdn);
  }
};
