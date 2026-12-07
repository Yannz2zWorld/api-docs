'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Tribun JMK48 Twibbon',
  category: 'Canvas',
  path: '/api/canvas/jmk',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Create JMK twibbon with circular frame',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/canvas/jmk', 'GET', values, cdn);
  }
};
