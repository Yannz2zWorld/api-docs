'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nano Banana",
  category: "Ai Image",
  path: "/api/ai-image/nano-banana",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Text to Image Generator AI",
  parameters: [{"name":"prompt","required":true,"example":"a cute cyberpunk cat in neon city, 8k resolution"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/nano-banana", 'GET', values, cdn);
  }
};
