'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Setneg News (Ministry of State Secretariat)",
  category: "Berita",
  path: "/api/news/setneg",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape official presidential, vice presidential, and cabinet secretariat news from the Ministry of State Secretariat (Kemensetneg). Automatically retrieves 5 pages.",
  parameters: [
    {name: "category",required: false,example: "berita_presiden_dan_pemerintah",description: "Category enum filter"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/news/setneg', 'GET', values, cdn);
  }
};
