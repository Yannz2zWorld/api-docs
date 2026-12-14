'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DreamAI Image Editor",
  category: "Image",
  path: "/api/image/dream/edit",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Edit and modify images based on AI text prompt using DreamAI art generator (Upload only).",
  parameters: [
    {name: "image",required: true,description: "Image file upload (multipart/form-data only)"},
    {name: "prompt",required: true,description: "Text prompt describing image modifications"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/dream/edit', 'POST', values, cdn);
  }
};
