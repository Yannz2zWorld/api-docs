'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "BypassAI — Humanize Text",
  category: "Ai",
  path: "/api/ai/bypassai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Rewrite text to bypass AI detection.",
  parameters: [
    {name: "text",required: true,description: "Text to humanize and rewrite"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/bypassai', 'GET', values, cdn);
  }
};
