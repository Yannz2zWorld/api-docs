'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Lens Product Intelligence & Describe",
  category: "Search",
  path: "/api/search/lens/describe",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "AI product breakdown: key features, typical price ranges, pros/cons, save tips, and authenticity checks.",
  parameters: [
    {name: "product",required: true,description: "Product name or model"},
    {name: "image",required: false,description: "Product image URL (optional)"},
    {name: "category",required: false,example: "general",description: "Category enum: general, electronics, fashion, beauty, home, toys, sports, automotive"},
    {name: "country",required: false,example: "ID",description: "Country enum: ID, US, GB, SG, MY, JP, AU, CA, DE, FR"},
    {name: "lang",required: false,example: "id",description: "Language enum: id, en, ms, ja, zh, de, es, fr"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/lens/describe', 'GET', values, cdn);
  }
};
