'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Brat",
  category: "Maker",
  path: "/api/maker/brat-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate viral Brat album aesthetic meme text images.",
  parameters: [
    {name: "text",required: true,description: "text"},
    {name: "blur",required: false,description: "Optional blur intensity (0-5)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/brat', 'GET', values, cdn);
  }
};
