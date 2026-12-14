'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AnimeCube — Home",
  category: "Anime",
  path: "/api/anime/animecube/home",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch latest anime/donghua list from AnimeCube home.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animecube/home', 'GET', values, cdn);
  }
};
