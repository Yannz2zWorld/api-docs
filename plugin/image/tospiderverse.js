'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Spiderverse",
  category: "Image",
  path: "/api/image/tospiderverse",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert photos into Spider-Man Across the Spider-Verse animation style.",
  parameters: [
    {name: "image",required: false,description: "image"},
    {name: "prompt",required: false,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/tospiderverse', 'POST', values, cdn);
  }
};
