'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Live Fun Facts',
  category: 'Fun',
  path: '/api/fun/livefunfact',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Generate comprehensive medical fun facts about human body based on birth date',
  parameters: [{"name": "birthdate", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/fun/livefunfact', 'GET', values, cdn);
  }
};
