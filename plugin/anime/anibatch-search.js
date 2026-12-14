'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AniBatch — Search",
  category: "Anime",
  path: "/api/anime/anibatch/search",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search anime titles and releases on AniBatch.",
  parameters: [
    {name: "query",required: true,description: "Anime title or keyword to search"},
    {name: "page",required: false,description: "Page number (default: 1)"},
    {name: "sort",required: false,description: "Sort order (e.g. popular, latest, default: popular)"},
    {name: "all",required: false,description: "Fetch up to 20 pages automatically (default: false)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anibatch/search', 'GET', values, cdn);
  }
};
