'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Manusialidi",
  category: "Image",
  path: "/api/image/manusialidi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Manusialidi.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/manusialidi", 'GET', values, cdn);
  }
};
