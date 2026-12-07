'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Luvyaa Genres",
  category: "Manga",
  path: "/api/manga/luvyaa/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar genre atau filter komik berdasarkan genre di Luvyaa ID",
  parameters: [{"name":"genre","required":false,"example":"romance","description":"pilihan: action, adult, adventure, comedy, drama, ecchi, fantasy, harem, historical, horror, isekai, josei, martial-arts, mature, mecha, medical, mystery, psychological, reverse-harem, romance, school-life, sci-fi, seinen, shoujo, shounen, slice-of-life, smut, sports, supernatural, thriller, tragedy"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/luvyaa/genres", 'GET', values, cdn);
  }
};
