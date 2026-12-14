'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Emailnator Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/emailnator/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get inbox messages for an Emailnator temporary email address.",
  parameters: [
    {name: "email",required: true,description: "Temporary email address to check"},
    {name: "limit",required: false,description: "Maximum number of messages to retrieve (default: 20)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/emailnator/inbox', 'GET', values, cdn);
  }
};
