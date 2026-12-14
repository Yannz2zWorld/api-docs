'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "NoTrack AI",
  category: "Ai",
  path: "/api/ai/notrack-v2",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Chat with uncensored, direct, and unconstrained NoTrack AI assistant with file and image upload capabilities.",
  parameters: [
    {name: "text",required: true,description: "Prompt or message to submit to NoTrack AI"},
    {name: "model",required: false,example: "C",description: "Model selection: 'C' (NoTrack, default), 'A' (Minimax), 'F' (Consensus), or 'B' (ChatGPT)"},
    {name: "persona",required: false,example: "normal",description: "Persona style: 'normal' (default), 'concise', 'detailed', or 'creative'"},
    {name: "chat_id",required: false,description: "Chat session ID for continuing an existing conversation"},
    {name: "image",required: false,description: "Upload file or image attachment (supports images, documents, txt, pdf, etc.)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/notrack', 'POST', values, cdn);
  }
};
