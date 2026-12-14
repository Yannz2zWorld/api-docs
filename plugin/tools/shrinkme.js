'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Shrinkme Link Shortener",
  category: "Tools",
  path: "/api/tools/shrinkme",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Shorten URL using Shrinkme.io",
  parameters: [
    {name: "url",required: true,description: "url"},
    {name: "alias",required: false,description: "alias"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/shrinkme', 'GET', values, cdn);
  }
};
