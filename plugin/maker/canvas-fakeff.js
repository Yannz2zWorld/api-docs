'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Fake Ff",
  category: "Maker",
  path: "/api/maker/canvas-fakeff",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Fake Ff.",
  parameters: [
    { name: "lobby", required: true, description: "lobby" },
    { name: "username", required: true, example: "instagram", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-fakeFf", 'GET', values, cdn);
  }
};
