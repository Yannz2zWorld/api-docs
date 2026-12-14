'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bicolink URL Shortener",
  category: "Tools",
  path: "/api/tools/bicolink",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Shorten URL using Bicolink.com",
  parameters: [
    {name: "url",required: true,description: "url"},
    {name: "alias",required: false,description: "alias"},
    {name: "type",required: false,description: "type"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/bicolink', 'GET', values, cdn);
  }
};
