'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "FeelBetter AI",
  category: "Ai",
  path: "/api/ai/feelbetter-v3",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Conversational artificial intelligence that listens and supports users with emotional guidance. Strictly accepts HTTP POST requests with JSON payloads.",
  parameters: [
    {name: "text",required: true,description: "The user message or problem to talk about."},
    {name: "prompt",required: false,description: "Optional custom system prompt or persona."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/feelbetter', 'POST', values, cdn);
  }
};
