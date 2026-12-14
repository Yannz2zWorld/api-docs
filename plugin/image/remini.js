'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Remini Image HD",
  category: "Image",
  path: "/api/image/remini",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upscale and enhance photo resolution and clarity by 2x using AI image filters.",
  parameters: [
    {name: "file",required: false,description: "Image file to enhance (multipart/form-data, max 25MB)"},
    {name: "download",required: false,example: "true",description: "Stream enhanced image directly if set to true"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/remini', 'POST', values, cdn);
  }
};
