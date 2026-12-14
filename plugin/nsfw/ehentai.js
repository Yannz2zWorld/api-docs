'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "E-Hentai Search & Gallery Viewer",
  category: "Nsfw",
  path: "/api/nsfw/ehentai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search E-Hentai galleries with rich metadata tags, or retrieve full gallery details and resolved page images.",
  parameters: [
    {name: "type",required: false,example: "search",description: "Operation type: search or detail (default: search)"},
    {name: "query",required: false,description: "Search keyword or tag (e.g. parody:naruto, language:english)"},
    {name: "url",required: false,description: "E-Hentai gallery URL (e.g. https://e-hentai.org/g/4296506/4ad104aa29/)"},
    {name: "gid",required: false,description: "Gallery numerical ID"},
    {name: "token",required: false,description: "Gallery security token"},
    {name: "max_images",required: false,description: "Number of full-resolution images to resolve in detail mode (default: 5, max: 20)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/ehentai', 'GET', values, cdn);
  }
};
