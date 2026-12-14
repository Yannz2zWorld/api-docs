'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cek Redirect",
  category: "Tools",
  path: "/api/tools/cekredirect",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek Redirect.",
  parameters: [
    { name: "url", required: true, example: "https://files.catbox.moe/8u0z6w.jpg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/cekredirect", 'GET', values, cdn);
  }
};
