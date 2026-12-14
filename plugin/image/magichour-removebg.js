'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Magic Hour AI Background Remover",
  category: "Image",
  path: "/api/image/magichour/removebg",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Remove image background into transparent PNG using Magic Hour AI.",
  parameters: [
    {name: "image",required: false,description: "Image file (multipart/form-data) to remove background from"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/magichour/removebg', 'POST', values, cdn);
  }
};
