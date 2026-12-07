'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin Episode",
  category: "Anime",
  path: "/api/anime/anichin/episode",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail episode donghua lengkap dengan link download dan seluruh server streaming (iframe)",
  parameters: [{"name":"slug","required":true,"example":"tales-of-herding-gods"},{"name":"episode","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/episode", 'GET', values, cdn);
  }
};
