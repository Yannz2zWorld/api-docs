'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Figure v1',
  category: 'Ephoto',
  path: '/api/ephoto/v1/figure',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert photo to figure style v1',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/ephoto/v1/figure', 'GET', values, cdn);
  }
};
