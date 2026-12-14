'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ytsilverbutton",
  category: "Ephoto",
  path: "/api/ephoto/ytsilverbutton",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Ytsilverbutton dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/ytsilverbutton", 'GET', values, cdn);
  }
};
