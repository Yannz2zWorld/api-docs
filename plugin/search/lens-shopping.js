'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Lens Shopping Search",
  category: "Search",
  path: "/api/search/lens/shopping",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search shopping deals, store offers, prices, and product listings.",
  parameters: [
    {name: "query",required: true,description: "Product search query"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"},
    {name: "lang",required: false,example: "id",description: "Language enum: id, en, ms, ja, zh, de, es, fr"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/lens/shopping', 'GET', values, cdn);
  }
};
