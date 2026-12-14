'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Rikagusriani",
  category: "Asupan",
  path: "/api/asupan/rikagusriani",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Rikagusriani.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/rikagusriani", 'GET', values, cdn);
  }
};
