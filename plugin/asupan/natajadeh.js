'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Natajadeh",
  category: "Asupan",
  path: "/api/asupan/natajadeh",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Video/gambar acak Natajadeh.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/asupan/natajadeh", 'GET', values, cdn);
  }
};
