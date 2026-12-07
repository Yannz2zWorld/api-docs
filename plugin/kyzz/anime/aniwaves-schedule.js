'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Schedule",
  category: "Anime",
  path: "/api/anime/aniwaves/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan jadwal rilis anime harian atau tanggal tertentu",
  parameters: [{"name":"date","required":false,"example":"2024-05-01"},{"name":"dub","required":false},{"name":"tz","required":false,"example":"7"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/schedule", 'GET', values, cdn);
  }
};
