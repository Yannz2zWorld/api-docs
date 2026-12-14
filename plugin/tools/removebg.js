'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Background Remover",
  category: "Tools",
  path: "/api/tools/removebg",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Automatically remove image backgrounds using Pixelcut AI.",
  parameters: [
    {name: "image",required: false,description: "Image file (jpg/png/webp) to remove the background from"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/removebg', 'POST', values, cdn);
  }
};
