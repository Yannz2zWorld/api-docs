'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass EarnLinks",
  category: "Bypass",
  path: "/api/bypass/earnlinks",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass EarnLinks / AdLinkFly URL shortener links automatically",
  parameters: [
    {name: "url",required: true,description: "EarnLinks short URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/earnlinks', 'GET', values, cdn);
  }
};
