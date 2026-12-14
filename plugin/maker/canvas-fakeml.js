'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Fake Ml",
  category: "Maker",
  path: "/api/maker/canvas-fakeml",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Fake Ml.",
  parameters: [
    { name: "username", required: true, description: "Username" },
    { name: "border", required: true, description: "border" },
    { name: "glory", required: true, description: "glory" },
    { name: "gm", required: true, description: "gm" },
    { name: "honor", required: true, description: "honor" },
    { name: "imo", required: true, description: "imo" },
    { name: "legend", required: true, description: "legend" },
    { name: "mawi", required: true, description: "mawi" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-fakeMl", 'GET', values, cdn);
  }
};
