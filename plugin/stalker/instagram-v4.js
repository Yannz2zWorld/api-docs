'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'Instagram Stalker v3',
  category: 'Stalker',
  path: '/api/stalker/instagram-v4',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Cek profil Instagram dari username (pitucode v3).',
  parameters: [
    { name: 'username', required: true, example: 'cristiano', description: 'Username Instagram' },
  ],
  async run({ values }) {
    return proxyPitucode('/instagram-stalker-v3', values);
  },
};
