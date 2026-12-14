'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Carbon",
  category: "Maker",
  path: "/api/maker/carbon",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Carbon.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/carbon", 'GET', values, cdn);
  }
};
