'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hentai Haven Series",
  category: "Anime Hen",
  path: "/api/anime-hen/hentaihaven/series",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Ambil daftar anime berdasarkan kategori/genre (seperti uncensored, milf, harem, dll) di Hentai Haven",
  parameters: [{"name":"series","required":true,"example":"uncensored","description":"pilihan: uncensored, 3d, anal, ahegao, big-boobs, blow-job, bondage, cosplay, creampie, dark-skin, facial, fantasy, footjob, futanari, gangbang, glasses, harem, hd, incest, loli, maid, milf, monster-girl, nekomimi, netorare, nurse, pov, pregnant, public, rape, romance, schoolgirl, shota, stockings, succubus, swimsuit, teacher, tentacles, threesome, tsundere, ugly-bastard, virgin, watersports, yaoi, yuri"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hentaihaven/series", 'GET', values, cdn);
  }
};
