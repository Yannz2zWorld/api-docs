'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Galau Quote',
  category: 'Random',
  path: '/api/random/galauquote',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Random kata-kata galau.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/random/galauquote', values);
  },
};
