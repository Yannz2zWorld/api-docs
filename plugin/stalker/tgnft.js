'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Telegram NFT Stalk",
  category: "Stalker",
  path: "/api/stalker/tgnft",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Scrape and retrieve detailed information about Telegram NFT Gifts by URL or slug name.",
  parameters: [
    {name: "url",required: true,description: "Telegram NFT gift link or slug (e.g. t.me/nft/ViceCream-19430 or ViceCream-19430)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/tgnft', 'GET', values, cdn);
  }
};
