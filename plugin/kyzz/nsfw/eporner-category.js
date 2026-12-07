'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Category",
  category: "Nsfw",
  path: "/api/nsfw/eporner/category",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar video berdasarkan kategori/genre Eporner",
  parameters: [{"name":"category","required":true,"example":"japanese","description":"pilihan: japanese, amateur, anal, asian, bbw, bdsm, blowjob, brunette, 4k-porn, pov-porn, threesome, lesbians, redhead, milf, ebony, cumshot, hentai, vr, cosplay, hardcore, softcore"},{"name":"page","required":false},{"name":"order","required":false,"description":"pilihan: latest, popular, top-rated, longest, top-weekly, top-monthly"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/category", 'GET', values, cdn);
  }
};
