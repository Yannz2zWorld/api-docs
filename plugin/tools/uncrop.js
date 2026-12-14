'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pixelcut Uncrop",
  category: "Tools",
  path: "/api/tools/uncrop",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Automatically uncrop and expand images using Pixelcut AI.",
  parameters: [
    {name: "image",required: false,description: "Image file to uncrop (field: image)"},
    {name: "width",required: false,description: "Target uncrop width (default: 1024)"},
    {name: "height",required: false,description: "Target uncrop height (default: 1024)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/uncrop', 'POST', values, cdn);
  }
};
