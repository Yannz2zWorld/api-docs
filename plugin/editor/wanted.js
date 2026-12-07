'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Wanted Poster',
  category: 'Editor',
  path: '/api/editor/wanted',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Create wanted poster from image',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/editor/wanted', 'GET', values, cdn);
  }
};
