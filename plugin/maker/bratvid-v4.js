'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Bratvid",
  category: "Maker",
  path: "/api/maker/bratvid-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate animated Brat word-by-word video in MP4 or GIF format.",
  parameters: [
    {name: "text",required: true,description: "text"},
    {name: "format",required: false,example: "mp4",description: "format"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/bratvid', 'GET', values, cdn);
  }
};
