'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Euni",
  category: "Asupan",
  path: "/api/asupan/euni",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Euni.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/euni", 'GET', values, cdn);
  }
};
