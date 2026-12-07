'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Novelflow Ranking",
  category: "Novel",
  path: "/api/novel/novelflow/ranking",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil peringkat novel terpopuler di Novelflow berdasarkan tab dan kategori",
  parameters: [{"name":"tab","required":false,"example":"Ultimate-Rankings","description":"pilihan: Ultimate-Rankings, New-Arrivals, Completed-Novels, Trending-Stories"},{"name":"category","required":false,"example":"all","description":"pilihan: all, romance, werewolf, mafia, fantasy, lgbtq, yateen, paranormal, mysterycrime, sci-fi, vampire, action, erotica, other"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelflow/ranking", 'GET', values, cdn);
  }
};
