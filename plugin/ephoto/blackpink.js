'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Blackpink",
  category: "Ephoto",
  path: "/api/ephoto/blackpink",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Blackpink dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/blackpink", 'GET', values, cdn);
  }
};
