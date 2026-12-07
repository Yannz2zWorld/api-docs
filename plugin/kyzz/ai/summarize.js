'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AI Text Summarizer",
  category: "Ai",
  path: "/api/ai/summarize",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ringkas teks panjang atau artikel menjadi poin-poin penting dan kesimpulan padat",
  parameters: [{"name":"text","required":true,"example":"Kecerdasan buatan telah mengubah cara kerja industri teknologi dan medis. Banyak dokter kini terbantu dalam mendiagnosa penyakit lebih cepat dan akurat dengan bantuan model machine learning."}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/summarize", 'GET', values, cdn);
  }
};
