'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass Droplink",
  category: "Bypass",
  path: "/api/bypass/droplink",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass Droplink URL shortener links automatically",
  parameters: [
    {name: "url",required: true,description: "Droplink short URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/droplink', 'GET', values, cdn);
  }
};
