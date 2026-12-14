'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "JagoanManga — Schedule",
  category: "Manga",
  path: "/api/manga/jagoanmanga/schedule",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get latest manga releases grouped by provider source from JagoanManga.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/jagoanmanga/schedule', 'GET', values, cdn);
  }
};
