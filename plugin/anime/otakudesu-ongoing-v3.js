'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Ongoing Anime",
  category: "Anime",
  path: "/api/anime/otakudesu/ongoing-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "List of currently airing anime from Otakudesu (Pages 1–5)",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/ongoing', 'GET', values, cdn);
  }
};
