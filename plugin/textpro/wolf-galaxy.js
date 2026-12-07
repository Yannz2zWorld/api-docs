'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wolf Galaxy',
  category: 'Textpro',
  path: '/api/textpro/wolf-galaxy',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Membuat logo avatar wolf galaxy dengan dua teks',
  parameters: [{"name": "text1", "required": true}, {"name": "text2", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/textpro/wolf-galaxy', 'GET', values, cdn);
  }
};
