'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Complete Anime",
  category: "Anime",
  path: "/api/anime/otakudesu/complete-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "List of completed anime series from Otakudesu (Pages 1–5)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/complete', 'GET', values, cdn);
  }
};
