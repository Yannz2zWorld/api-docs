'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Fakta Unik',
  category: 'Random',
  path: '/api/random/faktaunik',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Random fakta-fakta unik.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/random/faktaunik', values);
  },
};
