'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sunlight",
  category: "Ephoto",
  path: "/api/ephoto/sunlight",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Sunlight dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/sunlight", 'GET', values, cdn);
  }
};
