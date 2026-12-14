'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "InboxKitten Read Message",
  category: "Tools",
  path: "/api/tools/tempmail/inboxkitten/message",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Read full HTML and text content of an email message from InboxKitten.",
  parameters: [
    {name: "region",required: true,description: "Region key from inbox message"},
    {name: "key",required: true,description: "Message key from inbox message"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/inboxkitten/message', 'GET', values, cdn);
  }
};
