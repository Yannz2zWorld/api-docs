'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Drake Meme",
  category: "Maker",
  path: "/api/maker/canvas-drakememe",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Drake Meme.",
  parameters: [
    { name: "teks1", required: true, description: "teks1" },
    { name: "teks2", required: true, description: "teks2" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-drakeMeme", 'GET', values, cdn);
  }
};
