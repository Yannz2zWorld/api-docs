'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Jadwal Bioskop Cinema XXI",
  category: "Search",
  path: "/api/search/bioskop",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Lihat jadwal daftar film yang sedang tayang (Now Playing) atau yang akan datang (Upcoming) di Cinema XXI",
  parameters: [{"name":"category","required":false,"example":"now-playing","description":"pilihan: now-playing, upcoming"},{"name":"query","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/bioskop", 'GET', values, cdn);
  }
};
