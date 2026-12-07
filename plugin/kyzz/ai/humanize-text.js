'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Humanize AI Text (Paraphraser.io)",
  category: "Ai",
  path: "/api/ai/humanize-text",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengubah teks buatan AI (ChatGPT/Gemini/dll) menjadi gaya penulisan manusia alami dan lolos deteksi AI",
  parameters: [{"name":"text","required":true,"example":"Kecerdasan buatan adalah teknologi yang sangat berkembang pesat di era modern saat ini."}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/humanize-text", 'GET', values, cdn);
  }
};
