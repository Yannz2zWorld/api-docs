'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Douyin",
  category: "Asupan",
  path: "/api/asupan/douyin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Douyin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/douyin", 'GET', values, cdn);
  }
};
