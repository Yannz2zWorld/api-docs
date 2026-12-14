'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Coverpubg",
  category: "Ephoto",
  path: "/api/ephoto/coverpubg",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Coverpubg dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/coverpubg", 'GET', values, cdn);
  }
};
