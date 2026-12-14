'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ttp",
  category: "Maker",
  path: "/api/maker/ttp-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Ttp.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/ttp", 'GET', values, cdn);
  }
};
