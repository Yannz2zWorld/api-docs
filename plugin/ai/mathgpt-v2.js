'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "MathGPT AI",
  category: "Ai",
  path: "/api/ai/mathgpt-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "AI matematika pintar untuk menyelesaikan soal eksak, aljabar, kalkulus, dan logika dengan langkah penyelesaian lengkap.",
  parameters: [{"name":"q","required":true,"example":"hitung turunan dari f(x) = 3x^2 + 5x - 7","description":"Pertanyaan matematika atau soal eksak"},{"name":"think","required":false,"example":"false","description":"Mode berpikir mendalam (true/false)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/mathgpt", 'GET', values, cdn);
  }
};
