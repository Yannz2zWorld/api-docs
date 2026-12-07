'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Mascot',
  category: 'Textpro',
  path: '/api/textpro/mascot',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat logo avatar mascot style dengan dua teks dan pilihan 92 style',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}, {"name": "style", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/mascot', 'GET', values, cdn);
  }
};
