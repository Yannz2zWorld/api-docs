'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Dinokuning",
  category: "Image",
  path: "/api/image/dinokuning",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Gambar acak Dinokuning.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/sticker/dinokuning", 'GET', values, cdn);
  }
};
