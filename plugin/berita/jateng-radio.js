'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Jateng Radio Live Stream & Now Playing",
  category: "Berita",
  path: "/api/news/jateng/radio",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get live stream URL and real-time now-playing broadcast information from Jateng Radio (Central Java Provincial Government).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/jateng/radio', 'GET', values, cdn);
  }
};
