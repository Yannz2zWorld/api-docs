'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hanime Home",
  category: "Anime Hen",
  path: "/api/anime-hen/hanime/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil landing page dan video populer/featured dari Hanime.tv",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/hanime/home", 'GET', values, cdn);
  }
};
