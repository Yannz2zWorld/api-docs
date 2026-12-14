'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Scribd Downloader",
  category: "Downloader",
  path: "/api/download/scribd",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve page image links from Scribd documents.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/scribd', 'GET', values, cdn);
  }
};
