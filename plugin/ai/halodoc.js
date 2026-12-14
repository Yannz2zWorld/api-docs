'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Halodoc AI (Hilda)",
  category: "Ai",
  path: "/api/ai/halodoc",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Medical and healthcare AI assistant from Halodoc (Hilda) for health consultation and medicine recommendations.",
  parameters: [
    {name: "prompt",required: true,description: "prompt"},
    {name: "sessionId",required: false,description: "Optional session ID for continuous conversation"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/halodoc', 'GET', values, cdn);
  }
};
