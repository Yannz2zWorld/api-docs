'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Bratvid V2",
  category: "Maker",
  path: "/api/maker/bratvid/v2-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate 60 FPS animated Brat word-by-word video in MP4 or GIF format with Apple emoji and themes.",
  parameters: [
    {name: "text",required: true,description: "text"},
    {name: "theme",required: false,example: "white",description: "theme"},
    {name: "blur",required: false,example: "0",description: "blur"},
    {name: "format",required: false,example: "mp4",description: "format"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/bratvid/v2', 'GET', values, cdn);
  }
};
