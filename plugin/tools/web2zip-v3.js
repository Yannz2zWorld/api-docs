'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Web2zip",
  category: "Tools",
  path: "/api/tools/web2zip-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Web2zip.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/web2zip", 'GET', values, cdn);
  }
};
