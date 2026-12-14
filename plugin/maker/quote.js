'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Quote Card",
  category: "Maker",
  path: "/api/maker/quote",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate aesthetic quote card image with bulge distortion, Apple emojis, and styling.",
  parameters: [
    {name: "text",required: true,description: "text"},
    {name: "theme",required: false,example: "quote",description: "theme"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/quote', 'GET', values, cdn);
  }
};
