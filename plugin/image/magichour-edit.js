'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Magic Hour Image Editor",
  category: "Image",
  path: "/api/image/magichour/edit",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Edit image using Magic Hour AI (qwen-edit) by uploading an image file (multipart/form-data) and providing a prompt.",
  parameters: [
    {name: "image",required: false,description: "Image file (multipart/form-data) to edit"},
    {name: "prompt",required: true,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/magichour/edit', 'POST', values, cdn);
  }
};
