'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NovelBin Detail",
  category: "Novel",
  path: "/api/novel/novelbin/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil detail novel NovelBin (title, cover, author, description, genres, chapter list)",
  parameters: [{"name":"url","required":true,"example":"heaven-officials-blessing-novel.html"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelbin/detail", 'GET', values, cdn);
  }
};
