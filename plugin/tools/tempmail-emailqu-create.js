'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "EmailQu Create Mailbox",
  category: "Tools",
  path: "/api/tools/tempmail/emailqu/create",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Create a disposable EmailQu email address (select a domain from the enum catalogue or let it choose randomly).",
  parameters: [
    {name: "domain",required: false,example: "leotechlab1.com",description: "Domain to use (choose from the available catalogue)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/emailqu/create', 'GET', values, cdn);
  }
};
