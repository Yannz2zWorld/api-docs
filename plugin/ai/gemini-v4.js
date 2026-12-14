'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google Gemini (Anonymous)",
  category: "Ai",
  path: "/api/ai/gemini-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Chat with Google Gemini AI for free without login.",
  parameters: [
    {name: "prompt",required: true,description: "The prompt or question to ask Google Gemini."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/gemini', 'GET', values, cdn);
  }
};
