'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NovelBin Home",
  category: "Novel",
  path: "/api/novel/novelbin/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil novel hot & terbaru dari beranda NovelBin",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelbin/home", 'GET', values, cdn);
  }
};
