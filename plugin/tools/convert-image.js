'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Image Converter",
  category: "Tools",
  path: "/api/tools/convert/image",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert image formats (PNG, JPG, WebP, PDF, etc.) using FreeConvert.",
  parameters: [
    {name: "to",required: true,example: "jpg",description: "to"},
    {name: "image",required: false,description: "image"},
    {name: "url",required: false,description: "url"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/convert/image', 'POST', values, cdn);
  }
};
