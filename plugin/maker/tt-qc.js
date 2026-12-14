'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker TikTok Quote Chat",
  category: "Maker",
  path: "/api/maker/tt/qc",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate TikTok aesthetic direct message quote chat screenshot with custom avatar, username, and message.",
  parameters: [
    {name: "text",required: true,description: "Chat bubble message text"},
    {name: "username",required: false,description: "Account name (default: Ditzzx)"},
    {name: "avatar",required: false,description: "Upload avatar image file (multipart/form-data) or avatar URL"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/tt/qc', 'POST', values, cdn);
  }
};
