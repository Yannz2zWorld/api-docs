'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "ChatGPT V2 Chat",
  category: "Ai",
  path: "/api/ai/chatgpt-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "ChatGPT V2 Chat: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "action", required: true, example: "chat", description: "Pilihan: chat, search, vision, generate, edit" },
    { name: "text", required: false, description: "Teks" },
    { name: "image", required: false, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/chatgptv2", 'GET', values, cdn);
  }
};
