'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Fake Mobile Legends Card",
  category: "Maker",
  path: "/api/maker/fake/ml",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate custom Mobile Legends profile card with avatar upload, username, rank, and border.",
  parameters: [
    {name: "avatar",required: false,description: "Upload avatar image file (multipart/form-data) or image URL"},
    {name: "username",required: false,description: "Account name (default: Player)"},
    {name: "rank",required: false,example: "epic",description: "rank"},
    {name: "border",required: false,example: "0",description: "border"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/fake/ml', 'POST', values, cdn);
  }
};
