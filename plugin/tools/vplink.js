'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vplink URL Shortener",
  category: "Tools",
  path: "/api/tools/vplink",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Shorten URL using Vplink.in",
  parameters: [
    {name: "url",required: true,example: "https://google.com",description: "Destination URL to shorten"},
    {name: "alias",required: false,example: "mycustomlink",description: "Custom alias for the shortened URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/vplink', 'GET', values, cdn);
  }
};
