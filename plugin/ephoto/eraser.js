'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Eraser",
  category: "Ephoto",
  path: "/api/ephoto/eraser",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Eraser dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/eraser", 'GET', values, cdn);
  }
};
