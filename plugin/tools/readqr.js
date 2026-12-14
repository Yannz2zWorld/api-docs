'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Read QR Code",
  category: "Tools",
  path: "/api/tools/readqr",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Decode and read QR Code payload from an uploaded image file (multipart/form-data).",
  parameters: [
    {name: "image",required: false,description: "Uploaded QR image file"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/readqr', 'POST', values, cdn);
  }
};
