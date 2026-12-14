'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "InboxKitten Check Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/inboxkitten/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check inbox messages for an InboxKitten email or username.",
  parameters: [
    {name: "email",required: true,description: "InboxKitten email or username to check"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/inboxkitten/inbox', 'GET', values, cdn);
  }
};
