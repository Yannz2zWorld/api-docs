'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DeepSeek AI V2",
  category: "Ai",
  path: "/api/ai/deepseek-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan DeepSeek mode deep thinking, menampilkan proses reasoning dan jawaban akhir. Setiap request adalah percakapan baru (tidak ada history)",
  parameters: [{"name":"prompt","required":true,"example":"Jelaskan teori relativitas secara sederhana"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/deepseek", 'GET', values, cdn);
  }
};
