'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Iqc v1',
  category: 'Maker',
  path: '/api/maker/v1/iqc',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat gambar IQC dari teks v1',
  parameters: [{"name": "text", "required": true}, {"name": "provider", "required": false}, {"name": "jam", "required": false}, {"name": "baterai", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/maker/v1/iqc', 'GET', values, cdn);
  }
};
