'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AnimeIn Genre",
  category: "Anime",
  path: "/api/anime/animein/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari anime berdasarkan genre atau daftar genre jika kosong",
  parameters: [{"name":"genre","required":false,"example":"Action","description":"pilihan: Action, Adventure, Comedy, Demons, Drama, Ecchi, Fantasy, Game, Harem, Historical, Horror, Magic, Martial Arts, Mecha, Military, Music, Mystery, Parody, Psychological, Romance, School, Sci-Fi, Seinen, Shoujo, Shoujo Ai, Shounen, Shounen Ai, Slice of Life, Sports, Super Power, Supernatural, Thriller, Tokusatsu"},{"name":"page","required":false,"example":"0"},{"name":"sort","required":false,"example":"views","description":"pilihan: views, latest"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/animein/genre", 'GET', values, cdn);
  }
};
