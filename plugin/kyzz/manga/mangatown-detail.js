'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaTown Detail",
  category: "Manga",
  path: "/api/manga/mangatown/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan informasi lengkap manga, sinopsis, author, ranking, dan daftar chapter dari MangaTown",
  parameters: [{"name":"slug","required":true,"example":"the_beloved_vina_can_t_escape_the_sequel_s_male_leads"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangatown/detail", 'GET', values, cdn);
  }
};
