'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Galaxy",
  category: "Ephoto",
  path: "/api/ephoto/galaxy",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Galaxy dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/galaxy", 'GET', values, cdn);
  }
};
