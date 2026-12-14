'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TempMail Org Read Message",
  category: "Tools",
  path: "/api/tools/tempmail/org/message",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve full body text, HTML, and attachments of a message from Temp-Mail by ID.",
  parameters: [
    {name: "token",required: true,description: "Access token returned when creating the mailbox"},
    {name: "id",required: true,description: "Message ID from inbox"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tempmail/tempmail/org/message', 'GET', values, cdn);
  }
};
