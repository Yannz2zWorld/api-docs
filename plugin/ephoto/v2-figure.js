'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Figure v2',
  category: 'Ephoto',
  path: '/api/ephoto/v2/figure',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Change photo to figure style v2',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/v2/figure', 'GET', values, cdn);
  }
};
