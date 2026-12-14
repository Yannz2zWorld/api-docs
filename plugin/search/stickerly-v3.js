'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Stickerly Search",
  category: "Search",
  path: "/api/search/stickerly-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Search for sticker packs on Sticker.ly by keyword.",
  parameters: [
    {name: "q",required: true,description: "q"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/stickerly', 'GET', values, cdn);
  }
};
