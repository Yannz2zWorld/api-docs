'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Proxy Scraper",
  category: "Tools",
  path: "/api/tools/proxy",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve a list of public proxies (HTTP, HTTPS, SOCKS4, SOCKS5) from multiple sources.",
  parameters: [
    {name: "protocol",required: false,example: "all",description: "protocol"},
    {name: "limit",required: false,description: "limit"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/proxy', 'GET', values, cdn);
  }
};
