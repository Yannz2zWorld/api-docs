'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Telegram Group Search (telegroup)",
  category: "Search",
  path: "/api/search/telegroup",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search top public Telegram groups and channels via Combot.",
  parameters: [
    {name: "query",required: false,description: "query"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/telegroup', 'GET', values, cdn);
  }
};
