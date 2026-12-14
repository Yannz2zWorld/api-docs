'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Alight Motion Verify",
  category: "Premium",
  path: "/api/premium/alightmotion/verify",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Verify Alight Motion Premium (Premium: 60/day, VIP: 150/day)",
  parameters: [
    {name: "email",required: true,description: "email"},
    {name: "link",required: true,description: "link"},
    {name: "orderid",required: false,description: "orderid"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/alightmotion/verify', 'GET', values, cdn);
  }
};
