'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "iPhone Quote Chat (IQC)",
  category: "Maker",
  path: "/api/maker/iqc-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate realistic iPhone WhatsApp / iMessage style quote chat images with reaction bar.",
  parameters: [
    {name: "text",required: true,description: "Main message inside the chat bubble"},
    {name: "time",required: false,description: "Message timestamp (e.g. 12:30, default: current server time)"},
    {name: "reply_name",required: false,description: "Sender name of the replied message"},
    {name: "reply_text",required: false,description: "Content of the replied message"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/iqc', 'GET', values, cdn);
  }
};
