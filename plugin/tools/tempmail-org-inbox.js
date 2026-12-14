'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TempMail Org Check Inbox",
  category: "Tools",
  path: "/api/tools/tempmail/org/inbox",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve received messages for a Temp-Mail mailbox using its access token.",
  parameters: [
    {name: "token",required: true,description: "Access token returned when creating the mailbox"},
    {name: "after",required: false,description: "Optional pagination cursor to retrieve messages after a specific ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/tempmail/org/inbox', 'GET', values, cdn);
  }
};
