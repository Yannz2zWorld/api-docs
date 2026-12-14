'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sshp",
  category: "Tools",
  path: "/api/tools/sshp",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Sshp.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/sshp", 'GET', values, cdn);
  }
};
