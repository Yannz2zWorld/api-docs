'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "DeepSeek AI",
  category: "Ai",
  path: "/api/ai/deepseek-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Chat AI DeepSeek (V4 Flash, R1-0528, V3.2) via deep-seek.ai dengan dukungan multi-model dan session percakapan.",
  parameters: [{"name":"text","required":true,"example":"Halo, siapa kamu?","description":"Pertanyaan atau pesan untuk DeepSeek AI"},{"name":"model","required":false,"example":"deepseek/deepseek-v4-flash","description":"Pilihan model: deepseek-v4-flash, deepseek-r1-0528, deepseek-v3.2"},{"name":"session","required":false,"description":"ID sesi percakapan (riwayat disimpan hingga 1 jam, maks 20 pesan)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/deepseek", 'GET', values, cdn);
  }
};
