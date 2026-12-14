'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Vccgen",
  category: "Tools",
  path: "/api/tools/vccgen",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Vccgen.",
  parameters: [
    { name: "jumlah", required: true, description: "jumlah" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/vccgen", 'GET', values, cdn);
  }
};
