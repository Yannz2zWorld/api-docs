'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus News",
  category: "Games",
  path: "/api/game/supersus/news",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar berita resmi Super Sus",
  parameters: [{"name":"lang","required":false},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/supersus/news", 'GET', values, cdn);
  }
};
