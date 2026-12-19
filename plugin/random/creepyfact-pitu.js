'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Creepy Fact',
  category: 'Random',
  path: '/api/random/creepyfact',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Random fakta-fakta menyeramkan.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/random/creepyfact', values);
  },
};
