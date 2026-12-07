'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Genre",
  category: "Manga",
  path: "/api/manga/softkomik/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Filter komik berdasarkan genre",
  parameters: [{"name":"genre","required":true,"example":"Action","description":"pilihan: Action, Adventure, Comedy, Drama, Fantasy, Harem, Historical, Horror, Isekai, Josei, Martial Arts, Mature, Mystery, Reincarnation, Romance, School Life, Sci-fi, Seinen, Shoujo, Shounen, Slice of Life, Sports, Super Power, Supernatural, Thriler, Tragedy, Webtoons"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/genre", 'GET', values, cdn);
  }
};
