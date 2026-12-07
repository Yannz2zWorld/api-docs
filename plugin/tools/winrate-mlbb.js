'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Hitung Winrate MLBB',
  category: 'Tools',
  path: '/api/tools/winrate-mlbb',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Menghitung berapa win streak tanpa kalah untuk mencapai target winrate',
  parameters: [{"name": "total_match", "required": true}, {"name": "wr_now", "required": true}, {"name": "wr_target", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/winrate-mlbb', 'GET', values, cdn);
  }
};
