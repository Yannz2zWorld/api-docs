'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin Detail V2",
  category: "Anime",
  path: "/api/anime/anichin/detail-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail lengkap sebuah seri donghua: sinopsis, poster, meta info, daftar episode, dan link download",
  parameters: [{"name":"slug","required":true,"example":"tales-of-herding-gods"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/detail", 'GET', values, cdn);
  }
};
