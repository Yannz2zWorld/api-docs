'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "iPhone Quote Chat (Pink Aesthetic)",
  category: "Maker",
  path: "/api/maker/iqc/pink",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate iPhone WhatsApp/iMessage aesthetic pink quote chat with glassmorphism menu and custom status bar.",
  parameters: [
    {name: "text",required: false,description: "Caption or chat bubble text"},
    {name: "image",required: false,description: "Upload image file (multipart/form-data) or image URL"},
    {name: "time",required: false,description: "Status bar time (default: current time, e.g. 13.45)"},
    {name: "bubble_time",required: false,description: "Time inside chat bubble (default: same as time)"},
    {name: "network",required: false,example: "4G",description: "network"},
    {name: "signal",required: false,example: "0",description: "signal"},
    {name: "battery",required: false,description: "battery"},
    {name: "charging",required: false,example: "true",description: "charging"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/iqc/pink', 'POST', values, cdn);
  }
};
