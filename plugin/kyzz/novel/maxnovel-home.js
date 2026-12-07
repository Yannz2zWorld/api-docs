'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Maxnovel Home",
  category: "Novel",
  path: "/api/novel/maxnovel/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar novel MaxNovel berdasarkan pilihan genre",
  parameters: [{"name":"genre","required":false,"example":"all","description":"pilihan: all, fantasi, perkotaan, fanfic, horror, literatur"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/maxnovel/home", 'GET', values, cdn);
  }
};
