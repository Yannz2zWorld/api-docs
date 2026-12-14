'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Generator Email Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/generator/email/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check a temporary email inbox and display all messages, plain text content, and extracted links.",
  parameters: [
    {name: "email",required: true,description: "Email address to check (e.g. user@domain.com)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/generator/email/inbox', 'GET', values, cdn);
  }
};
