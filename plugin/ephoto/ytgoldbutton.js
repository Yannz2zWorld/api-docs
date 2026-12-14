'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ytgoldbutton",
  category: "Ephoto",
  path: "/api/ephoto/ytgoldbutton",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Ytgoldbutton dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/ephoto/ytgoldbutton", 'GET', values, cdn);
  }
};
