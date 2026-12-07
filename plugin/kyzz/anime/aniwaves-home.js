'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Home",
  category: "Anime",
  path: "/api/anime/aniwaves/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime spotlight, update terbaru, top tables, dan anime teratas",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/home", 'GET', values, cdn);
  }
};
