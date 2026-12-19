'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Bucin Quote',
  category: 'Random',
  path: '/api/random/bucinquote',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Random kata-kata bucin.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/random/bucinquote', values);
  },
};
