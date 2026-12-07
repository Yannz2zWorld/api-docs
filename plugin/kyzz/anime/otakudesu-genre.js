'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Anime by Genre",
  category: "Anime",
  path: "/api/anime/otakudesu/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime berdasarkan kategori genre di Otakudesu",
  parameters: [{"name":"genre","required":true,"example":"action","description":"pilihan: action, adventure, comedy, demons, drama, ecchi, fantasy, game, harem, historical, horror, josei, magic, martial-arts, mecha, military, music, mystery, parody, psychological, romance, samurai, school, sci-fi, seinen, shoujo, shoujo-ai, shounen, shounen-ai, slice-of-life, space, sports, super-power, supernatural, thriller, vampire"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/genre", 'GET', values, cdn);
  }
};
