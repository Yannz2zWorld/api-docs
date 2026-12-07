'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Trending",
  category: "Nsfw",
  path: "/api/nsfw/eporner/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar video trending / populer di Eporner",
  parameters: [{"name":"page","required":false},{"name":"period","required":false,"description":"pilihan: top-weekly, top-monthly, popular, top-rated"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/trending", 'GET', values, cdn);
  }
};
