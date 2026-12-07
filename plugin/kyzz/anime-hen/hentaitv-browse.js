'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HentaiTV Browse",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaitv/browse",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari dan telusuri daftar video anime hentai dari Hentai.tv",
  parameters: [{"name":"query","required":false,"example":"isekai"},{"name":"tag","required":false,"description":"pilihan: vanilla, romance, anal, big-boobs, maid, incest, comedy, school-girl, glasses, swimsuit, loli, virgin, uncensored, censored, ahegao, milf, ntr, yaoi, yuri, mind-control, elf, monster, creampie, blowjob"},{"name":"page","required":false,"example":"1"},{"name":"sort","required":false,"example":"latest","description":"pilihan: latest, popular, views"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaitv/browse", 'GET', values, cdn);
  }
};
