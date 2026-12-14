'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nightstars",
  category: "Ephoto",
  path: "/api/ephoto/nightstars",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Nightstars dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/nightstars", 'GET', values, cdn);
  }
};
