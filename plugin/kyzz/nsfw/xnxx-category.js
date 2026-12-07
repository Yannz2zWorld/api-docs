'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Category",
  category: "Nsfw",
  path: "/api/nsfw/xnxx/category",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil daftar kategori XNXX atau mengambil video berdasarkan nama/slug kategori",
  parameters: [{"name":"category","required":false,"example":"japanese","description":"pilihan: japanese, asian, amateur, milf, big-tits, anal, blowjob, creampie, teen, hentai, hardcore, ebony, latina, lesbian, threesome, pov, squirt, massage, interracial, cosplay, stepsister, stepmom, office, schoolgirl, public, verified-amateurs"},{"name":"page","required":true}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/xnxx/category", 'GET', values, cdn);
  }
};
