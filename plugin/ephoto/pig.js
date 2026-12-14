'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Pig",
  category: "Ephoto",
  path: "/api/ephoto/pig",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Pig dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/pig", 'GET', values, cdn);
  }
};
