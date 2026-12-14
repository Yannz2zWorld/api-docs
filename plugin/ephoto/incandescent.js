'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Incandescent",
  category: "Ephoto",
  path: "/api/ephoto/incandescent",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Incandescent dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/incandescent", 'GET', values, cdn);
  }
};
