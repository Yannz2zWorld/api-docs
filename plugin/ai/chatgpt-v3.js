'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Chat GPT",
  category: "Ai",
  path: "/api/ai/chatgpt-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ai chat gpt models",
  parameters: [{"name":"question","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/chatgpt", 'GET', values, cdn);
  }
};
