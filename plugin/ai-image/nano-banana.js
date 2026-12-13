'use strict';
const { proxyKyzz } = require('../../lib/kyzzProxy');
const { makeImage } = require('../../lib/apicloudProxy');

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
    try {
      return await proxyKyzz("/api/ai-image/nano-banana", 'GET', values, cdn);
    } catch (error) {
      // input salah tetap dikasih tau, selain itu pindah ke api-cloud
      if (error && error.statusCode === 400) throw error;
      return makeImage(values.prompt, cdn);
    }
  }
};
