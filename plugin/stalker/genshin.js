'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Genshin Impact',
  category: 'Stalker',
  path: '/api/stalker/genshin',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Get Genshin account information',
  parameters: [{"name": "id", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/stalker/genshin', 'GET', values, cdn);
  }
};
