'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cloudflare AI Chat",
  category: "Ai",
  path: "/api/ai/cloudflare",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan Cloudflare AI (Llama 3.1, Llama 3.3, Mistral, Qwen, Gemma)",
  parameters: [{"name":"prompt","required":true,"example":"Siapakah kamu?"},{"name":"system","required":false},{"name":"model","required":false,"description":"pilihan: @cf/meta/llama-3.1-8b-instruct-fast, @cf/meta/llama-3.1-70b-instruct, @cf/meta/llama-3.3-70b-instruct-fp8-fast, @cf/mistral/mistral-7b-instruct-v0.2, @cf/qwen/qwen1.5-7b-chat-awq, @cf/google/gemma-7b-it-lora"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/cloudflare", 'GET', values, cdn);
  }
};
