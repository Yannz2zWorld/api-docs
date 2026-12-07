'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "DeepAI Chat",
  category: "Ai",
  path: "/api/ai/deepai-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Chat AI gratis via DeepAI (deepai.org) dengan dukungan akses web dan session percakapan (rolling 15 chat + backup 5 chat).",
  parameters: [{"name":"text","required":true,"example":"Halo, siapa kamu?","description":"Pertanyaan atau pesan untuk DeepAI"},{"name":"model","required":false,"example":"standard","description":"Pilihan model: standard atau online"},{"name":"session","required":false,"description":"ID sesi percakapan (15 chat, auto-backup 5 chat terakhir)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/deepai", 'GET', values, cdn);
  }
};
