'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker WhatsApp Quote Chat",
  category: "Maker",
  path: "/api/maker/wa/qc",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate WhatsApp style quote chat bubble screenshot with custom profile picture, username, phone, and media.",
  parameters: [
    {name: "text",required: false,description: "Chat bubble message text (required if no image provided)"},
    {name: "username",required: false,description: "Account name (default: ~ Someone)"},
    {name: "phone",required: false,description: "Phone number (default: +62 838-2312-6543)"},
    {name: "tag",required: false,description: "Tag or bio below the name (optional)"},
    {name: "avatar",required: false,description: "Upload profile picture (multipart) or avatar URL"},
    {name: "image",required: false,description: "Upload message image (multipart) or image URL"},
    {name: "mode",required: false,example: "dark",description: "Display theme dark or light (default: dark)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/wa/qc', 'POST', values, cdn);
  }
};
