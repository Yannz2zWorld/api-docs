'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Jadi Disney",
  category: "Maker",
  path: "/api/maker/jadidisney",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin Jadi Disney.",
  parameters: [
    { name: "s", required: true, description: "s" },
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/maker/jadidisney", 'GET', values, cdn);
  }
};
