'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Televisi",
  category: "Ephoto",
  path: "/api/ephoto/televisi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Televisi dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/televisi", 'GET', values, cdn);
  }
};
