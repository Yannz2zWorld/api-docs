'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Iqc',
  category: 'Maker',
  path: '/api/maker/iqc',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar IQC dari teks',
  parameters: [{"name": "text", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/iqc', 'GET', values, cdn);
  }
};
