'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mailbin Inbox Messages",
  category: "Tools",
  path: "/api/tools/tempmail/mailbin/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check and retrieve received emails and OTP messages for a temporary mailbox.",
  parameters: [
    {name: "email",required: true,description: "Temporary email address"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/mailbin/inbox', 'GET', values, cdn);
  }
};
