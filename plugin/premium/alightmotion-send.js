'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Alight Motion Send",
  category: "Premium",
  path: "/api/premium/alightmotion/send",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Send Alight Motion Premium verification link (Premium: 60/day, VIP: 150/day)",
  parameters: [
    {name: "email",required: true,description: "email"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/alightmotion/send', 'GET', values, cdn);
  }
};
