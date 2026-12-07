'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Code Converter',
  category: 'Tools',
  path: '/api/tools/codeconvert',
  method: 'POST',
  premium: false,
  source: 'nexray',
  description: 'Convert between CJS and ESM module formats',
  parameters: [{"name": "file", "required": true}, {"name": "mode", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/codeconvert', 'POST', values, cdn);
  }
};
