'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tiktok",
  category: "Asupan",
  path: "/api/asupan/tiktok",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Tiktok.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/tiktok", 'GET', values, cdn);
  }
};
