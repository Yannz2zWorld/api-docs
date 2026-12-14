'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Attp",
  category: "Maker",
  path: "/api/maker/attp-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Attp.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/attp", 'GET', values, cdn);
  }
};
