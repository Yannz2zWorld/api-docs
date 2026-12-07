'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaTown Read Chapter",
  category: "Manga",
  path: "/api/manga/mangatown/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh gambar halaman chapter manga dari MangaTown",
  parameters: [{"name":"chapter","required":true,"example":"the_beloved_vina_can_t_escape_the_sequel_s_male_leads/c023"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangatown/read", 'GET', values, cdn);
  }
};
