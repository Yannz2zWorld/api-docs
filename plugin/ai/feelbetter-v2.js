'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "FeelBetter AI",
  category: "Ai",
  path: "/api/ai/feelbetter-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Asisten AI konseling & dukungan emosional penuh empati untuk mendengarkan curhat, stres, dan kesehatan mental.",
  parameters: [{"name":"pesan","required":true,"example":"Aku merasa lelah dan butuh seseorang untuk mendengarkan","description":"Pesan curhat atau obrolan untuk FeelBetter AI"},{"name":"session","required":false,"example":"default","description":"ID sesi untuk melanjutkan memori obrolan (opsional)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/feelbetter", 'GET', values, cdn);
  }
};
