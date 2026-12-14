'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Fake Saldo Dana",
  category: "Maker",
  path: "/api/maker/canvas-fakesaldodana",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Fake Saldo Dana.",
  parameters: [
    { name: "saldo", required: true, description: "saldo" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-fakeSaldoDana", 'GET', values, cdn);
  }
};
