'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Brat 3 Text",
  category: "Maker",
  path: "/api/maker/brat/3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate 3-tier Brat style meme image with top, middle, and bottom text.",
  parameters: [
    {name: "top",required: true,description: "top"},
    {name: "text",required: true,description: "text"},
    {name: "bottom",required: true,description: "bottom"},
    {name: "blur",required: false,example: "0",description: "blur"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/brat/3', 'GET', values, cdn);
  }
};
