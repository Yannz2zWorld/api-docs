'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaBox Home",
  category: "Streaming",
  path: "/api/streaming/dramabox/home-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve featured dramas and curated catalog sections from the DramaBox homepage.",
  parameters: [
    {name: "lang",required: false,description: "Content language code (default: en)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramabox/home', 'GET', values, cdn);
  }
};
