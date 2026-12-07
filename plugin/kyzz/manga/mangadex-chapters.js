'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaDex Chapters",
  category: "Manga",
  path: "/api/manga/mangadex/chapters",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar chapter manga dari MangaDex",
  parameters: [{"name":"id","required":true,"example":"32d76d19-8a05-4db0-9fc2-e0b0648fe9d0"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangadex/chapters", 'GET', values, cdn);
  }
};
