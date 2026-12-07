'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Alya AI",
  category: "Ai",
  path: "/api/ai/alya",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Alya, teman virtual ceria 19 tahun. Persona udah ke-embed otomatis, tinggal ketik aja",
  parameters: [{"name":"message","required":true,"example":"Haii Alya, lagi ngapain?"},{"name":"session","required":false,"example":"my-session-1"},{"name":"callback","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/alya", 'GET', values, cdn);
  }
};
