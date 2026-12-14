'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ukhty",
  category: "Asupan",
  path: "/api/asupan/ukhty-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Ukhty.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/ukhty", 'GET', values, cdn);
  }
};
