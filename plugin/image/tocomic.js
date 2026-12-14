'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Comic",
  category: "Image",
  path: "/api/image/tocomic",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Transform photos into Marvel/DC comic book art with halftone effects.",
  parameters: [
    {name: "image",required: false,description: "image"},
    {name: "prompt",required: false,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/tocomic', 'POST', values, cdn);
  }
};
