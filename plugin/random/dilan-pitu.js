'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Dilan Quote',
  category: 'Random',
  path: '/api/random/dilanquote',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Random kata-kata Dilan.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/random/dilanquote', values);
  },
};
