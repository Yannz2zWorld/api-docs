'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mixcloud Downloader",
  category: "Downloader",
  path: "/api/download/mixcloud",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Extract metadata and stream URLs from Mixcloud music/audio.",
  parameters: [
    {name: "url",required: true,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/download/mixcloud', 'GET', values, cdn);
  }
};
