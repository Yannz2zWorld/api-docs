'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TMailCloud Check Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/tmailcloud/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve received inbox messages for a specified TMailCloud mailbox.",
  parameters: [
    {name: "email",required: true,description: "Email address to check for received messages"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/tmailcloud/inbox', 'GET', values, cdn);
  }
};
