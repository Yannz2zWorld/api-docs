'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Indowebnovel Home",
  category: "Novel",
  path: "/api/novel/indowebnovel/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil update chapter terbaru dan daftar novel populer di beranda Indowebnovel",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/indowebnovel/home", 'GET', values, cdn);
  }
};
