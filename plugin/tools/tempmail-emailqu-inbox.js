'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "EmailQu Check Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/emailqu/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check and retrieve received messages for an EmailQu email address.",
  parameters: [
    {name: "email",required: true,description: "Email address to check for received messages"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/emailqu/inbox', 'GET', values, cdn);
  }
};
