'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass LinkPays",
  category: "Bypass",
  path: "/api/bypass/linkpays",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass LinkPays URL shortener links automatically (traverses WP Safelink blog chain)",
  parameters: [
    {name: "url",required: true,description: "LinkPays short URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/linkpays', 'GET', values, cdn);
  }
};
