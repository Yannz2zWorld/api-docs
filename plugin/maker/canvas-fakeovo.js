'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Fake Ovo",
  category: "Maker",
  path: "/api/maker/canvas-fakeovo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Fake Ovo.",
  parameters: [
    { name: "amount", required: true, description: "amount" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-fakeOvo", 'GET', values, cdn);
  }
};
