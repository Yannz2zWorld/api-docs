'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Gheayubi",
  category: "Asupan",
  path: "/api/asupan/gheayubi-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Gheayubi.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/gheayubi", 'GET', values, cdn);
  }
};
