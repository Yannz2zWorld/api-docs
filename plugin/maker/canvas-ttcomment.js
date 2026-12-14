'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Canvas Tt Comment",
  category: "Maker",
  path: "/api/maker/canvas-ttcomment",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Canvas Tt Comment.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/canvas-ttComment", 'GET', values, cdn);
  }
};
