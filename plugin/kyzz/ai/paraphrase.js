'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AI Paraphraser",
  category: "Ai",
  path: "/api/ai/paraphrase",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tulis ulang teks / kalimat dalam berbagai gaya bahasa (formal, santai, kreatif, ringkas)",
  parameters: [{"name":"text","required":true,"example":"Saya merasa sangat lelah setelah bekerja seharian penuh di kantor.&style=santai"},{"name":"style","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/paraphrase", 'GET', values, cdn);
  }
};
