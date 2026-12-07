'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Genre",
  category: "Novel",
  path: "/api/novel/fictionme/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar novel FictionMe berdasarkan genre tertentu",
  parameters: [{"name":"slug","required":false,"example":"werewolf","description":"pilihan: all, werewolf, billionaireceo, dark-romance, mafia, paranormal, romance, fantasy, steamy-stories-18, young-adult, thriller, lgbtq, urban"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/genre", 'GET', values, cdn);
  }
};
