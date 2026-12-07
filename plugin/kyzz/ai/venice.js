'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Venice AI Chat V2",
  category: "Ai",
  path: "/api/ai/venice-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengirim pertanyaan ke model Venice AI dan mendapatkan jawaban",
  parameters: [{"name":"message","required":true,"example":"Apa itu machine learning?"},{"name":"prompt","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/venice", 'GET', values, cdn);
  }
};
