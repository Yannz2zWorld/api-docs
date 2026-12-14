'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Anichin — Latest",
  category: "Anime",
  path: "/api/anime/anichin/latest",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch latest anime updates from Anichin.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anichin/latest', 'GET', values, cdn);
  }
};
