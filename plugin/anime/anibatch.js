'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AniBatch — Multi-Mode",
  category: "Anime",
  path: "/api/anime/anibatch",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Execute multi-mode AniBatch operations: search, detail, episodes, stream, and download.",
  parameters: [
    {name: "mode",required: true,example: "search",description: "Operation mode"},
    {name: "target",required: true,description: "Target query or anime slug"},
    {name: "extra",required: false,description: "Extra argument (e.g. episode number or range)"},
    {name: "page",required: false,description: "Page number for search"},
    {name: "sort",required: false,description: "Sort order for search"},
    {name: "all",required: false,description: "Fetch all pages for search"},
    {name: "resolve",required: false,description: "Resolve streams deeply"},
    {name: "quality",required: false,description: "Desired download quality"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/anibatch', 'GET', values, cdn);
  }
};
