'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "GPT-4o (Image Support)",
  category: "Ai",
  path: "/api/ai/gpt",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Chat with GPT-4o Mini supporting text and image input with Dragonfly session cache.",
  parameters: [
    {name: "text",required: false,description: "Prompt text or question to send."},
    {name: "image",required: false,description: "Image file, buffer, base64 string, or image URL for vision processing."},
    {name: "chatId",required: false,description: "Session chat ID for conversation continuity."}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/gpt', 'POST', values, cdn);
  }
};
