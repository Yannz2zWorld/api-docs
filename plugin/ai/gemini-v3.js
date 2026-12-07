'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Gemini AI",
  category: "Ai",
  path: "/api/ai/gemini-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Chat AI Gemini (3.1 Pro, 2.5 Pro, 2.5 Flash) dengan dukungan session percakapan dan analisis gambar (Vision).",
  parameters: [{"name":"text","required":true,"example":"Apa itu kucing?","description":"Pertanyaan atau instruksi untuk Gemini AI"},{"name":"model","required":false,"example":"gemini-3.1-pro","description":"Model Gemini yang digunakan"},{"name":"session","required":false,"description":"Session ID untuk melanjutkan konteks percakapan"},{"name":"image","required":false,"description":"URL gambar langsung (https://...) untuk analisis visual"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/gemini", 'GET', values, cdn);
  }
};
