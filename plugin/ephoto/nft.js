'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'NFT',
  category: 'Ephoto',
  path: '/api/ephoto/nft',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to pixel-art NFT style',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/nft', 'GET', values, cdn);
  }
};
