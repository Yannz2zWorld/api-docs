'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Tafsir Al-Qur'an",
  category: "Islamic",
  path: "/api/islamic/tafsir",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari tafsir ayat Al-Qur'an berdasarkan topik/kata kunci dari Tafsirq.com",
  parameters: [{"name":"query","required":true,"example":"sabar"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/tafsir", 'GET', values, cdn);
  }
};
