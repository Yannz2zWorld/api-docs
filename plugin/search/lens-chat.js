'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Lens Vision Chat",
  category: "Search",
  path: "/api/search/lens/chat",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Multimodal AI conversation to ask questions and discuss features of an image.",
  parameters: [
    {name: "message",required: true,description: "Your question or prompt"},
    {name: "image",required: false,description: "Image URL or base64 (optional)"},
    {name: "lang",required: false,example: "id",description: "Language enum: id, en, ms, ja, zh, de, es, fr"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/search/lens/chat', 'GET', values, cdn);
  }
};
