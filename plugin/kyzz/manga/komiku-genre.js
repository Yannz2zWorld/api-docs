'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Komiku By Genre",
  category: "Manga",
  path: "/api/manga/komiku/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar komik berdasarkan slug genre di Komiku",
  parameters: [{"name":"slug","required":true,"example":"action","description":"pilihan: action, adventure, comedy, crime, drama, ecchi, fantasy, harem, historical, horror, isekai, josei, magic, martial-arts, mecha, medical, music, mystery, psychological, romance, school-life, sci-fi, seinen, shoujo, shoujo-ai, shounen, shounen-ai, slice-of-life, sports, supernatural, thriller, tragedy"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/komiku/genre", 'GET', values, cdn);
  }
};
