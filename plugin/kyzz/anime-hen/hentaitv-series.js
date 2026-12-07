'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HentaiTV Series",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaitv/series",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar seluruh episode dari suatu judul anime series di Hentai.tv",
  parameters: [{"name":"slug","required":true,"example":"kaifuku-jutsushi-no-yarinaoshi"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaitv/series", 'GET', values, cdn);
  }
};
