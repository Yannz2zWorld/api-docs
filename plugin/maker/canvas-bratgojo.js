'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Brat Gojo",
  category: "Maker",
  path: "/api/maker/canvas-bratgojo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Brat Gojo.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-bratGojo", 'GET', values, cdn);
  }
};
