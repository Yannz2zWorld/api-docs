'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Lens Resale Valuation",
  category: "Search",
  path: "/api/search/lens/resale",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Estimate product resale value, typical secondary market prices, and optimal buying/selling advice.",
  parameters: [
    {name: "query",required: true,description: "Product name or brand"},
    {name: "image",required: false,description: "Product image URL (optional)"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/lens/resale', 'GET', values, cdn);
  }
};
