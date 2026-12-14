'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TalkTo AI",
  category: "Ai",
  path: "/api/ai/talkai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "TalkTo AI Beebop Companion with Dragonfly session support.",
  parameters: [
    {name: "text",required: true,description: "text"},
    {name: "chatId",required: false,description: "chatId"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/talkai', 'GET', values, cdn);
  }
};
