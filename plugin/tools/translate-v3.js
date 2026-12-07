'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Google Translator",
  category: "Tools",
  path: "/api/tools/translate-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Penerjemah teks dan gambar Google Translate cepat dan akurat dengan deteksi bahasa otomatis",
  parameters: [{"name":"text","required":true},{"name":"to","required":false,"example":"id"},{"name":"from","required":false,"example":"auto"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/translate", 'GET', values, cdn);
  }
};
