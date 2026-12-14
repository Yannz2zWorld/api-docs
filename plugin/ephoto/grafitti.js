'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Grafitti",
  category: "Ephoto",
  path: "/api/ephoto/grafitti",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Grafitti dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/grafitti", 'GET', values, cdn);
  }
};
