'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gemini AI V2",
  category: "Ai",
  path: "/api/ai/gemini-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat teks biasa & analisis gambar (Vision) Gemini AI",
  parameters: [{"name":"prompt","required":true,"example":"Halo Gemini, perkenalkan dirimu"},{"name":"session","required":false,"example":"user_123"},{"name":"model","required":false,"description":"pilihan: flash-lite, flash, pro"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/gemini", 'GET', values, cdn);
  }
};
