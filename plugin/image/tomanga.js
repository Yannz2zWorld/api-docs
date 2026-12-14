'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Manga",
  category: "Image",
  path: "/api/image/tomanga",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert photos into black & white Japanese manga illustrations using Magic Hour AI.",
  parameters: [
    {name: "image",required: false,description: "Image file (multipart/form-data) to convert to manga"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/tomanga', 'POST', values, cdn);
  }
};
