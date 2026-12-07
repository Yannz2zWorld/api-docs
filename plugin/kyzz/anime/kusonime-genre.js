'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kusonime Genre",
  category: "Anime",
  path: "/api/anime/kusonime/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime berdasarkan genre tertentu di Kusonime",
  parameters: [{"name":"name","required":true,"example":"action","description":"pilihan: action, adventure, cars, comedy, crime, dementia, demons, detective, drama, ecchi, fantasy, game, gore, gourmet, harem, historical, horror, josei, kids, magic, martial arts, mecha, military, music, mystery, mythology, parody, police, psychological, romance, samurai, school, sci-fi, seinen, shoujo, shoujo ai, shounen, shounen ai, slice of life, space, sports, super power, supernatural, suspense, thriller, vampire, yaoi, yuri"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/kusonime/genre", 'GET', values, cdn);
  }
};
