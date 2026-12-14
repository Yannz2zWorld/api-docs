'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Schedule",
  category: "Anime",
  path: "/api/anime/otakudesu/schedule-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Weekly anime broadcast schedule from Otakudesu",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/schedule', 'GET', values, cdn);
  }
};
