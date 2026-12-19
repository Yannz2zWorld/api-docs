'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

module.exports = {
  name: 'List Surah',
  category: 'Islamic',
  path: '/api/islamic/listsurah',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Daftar 114 surah Al-Quran.',
  parameters: [],
  async run({ values }) {
    return proxyPitucode('/islami/listsurah', values);
  },
};
