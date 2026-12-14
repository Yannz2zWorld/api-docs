'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google Lens Visual Search",
  category: "Search",
  path: "/api/search/lens/visual",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Perform visual reverse image search using Google Lens to find matching products, media, and source links.",
  parameters: [
    {name: "image",required: true,description: "Image URL or base64 string"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"},
    {name: "lang",required: false,example: "id",description: "Language enum: id, en, ms, ja, zh, de, es, fr"},
    {name: "moreinfo",required: false,description: "Optional context or hint"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/lens/visual', 'GET', values, cdn);
  }
};
