'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sakana AI",
  category: "Ai",
  path: "/api/ai/sakana-ai",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan Sakana AI, bisa pilih model dan mode deep thinking",
  parameters: [{"name":"question","required":true,"example":"Apa itu photosynthesis?"},{"name":"model","required":false,"example":"namazu","description":"pilihan: namazu, sakana, namazu-v2, namazu-pro, llama"},{"name":"thinking","required":false,"description":"pilihan: 0, 1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/sakana-ai", 'GET', values, cdn);
  }
};
