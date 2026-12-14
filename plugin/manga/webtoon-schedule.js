'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Webtoon — Schedule",
  category: "Manga",
  path: "/api/manga/webtoon/schedule",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve the webtoon list based on daily release schedules.",
  parameters: [
    {name: "day",required: false,description: "day"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/manga/webtoon/schedule', 'GET', values, cdn);
  }
};
