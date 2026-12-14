'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AI QwertyBot",
  category: "Ai",
  path: "/api/ai/qwertybot",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Multimodal AI assistant (QwertyBot 4.0 / Gemini) with multi-turn conversation and model selection (flash, turbo, pro).",
  parameters: [
    {name: "text",required: true,description: "Message or query for QwertyBot AI"},
    {name: "model",required: false,example: "flash",description: "Model choice: 'flash' (default), 'turbo', or 'pro'"},
    {name: "sessionId",required: false,description: "Session ID for ongoing conversation (optional)"},
    {name: "image",required: false,description: "Image URL for multimodal analysis (optional)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/qwertybot', 'GET', values, cdn);
  }
};
