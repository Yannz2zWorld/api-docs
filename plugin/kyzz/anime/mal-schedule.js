'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MAL Schedule",
  category: "Anime",
  path: "/api/anime/mal/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jadwal tayang anime minggu ini dari MyAnimeList",
  parameters: [{"name":"day","required":false,"example":"monday","description":"pilihan: monday, tuesday, wednesday, thursday, friday, saturday, sunday"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/mal/schedule", 'GET', values, cdn);
  }
};
