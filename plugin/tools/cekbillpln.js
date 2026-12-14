'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cek Billpln",
  category: "Tools",
  path: "/api/tools/cekbillpln",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek Billpln.",
  parameters: [
    { name: "id", required: true, example: "1", description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/cekbillpln", 'GET', values, cdn);
  }
};
