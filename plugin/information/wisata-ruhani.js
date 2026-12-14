'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Wisata Ruhani Info",
  category: "Information",
  path: "/api/information/wisata/ruhani",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape wisata and travel destinations, honeymoon spots, and spiritual tourism articles from WisataRuhani.",
  parameters: [
    {name: "q",required: false,description: "Search keyword for destinations or articles"},
    {name: "category",required: false,example: "blog",description: "Category enum filter"},
    {name: "page",required: false,description: "Page number (default: 1)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/wisata/ruhani', 'GET', values, cdn);
  }
};
