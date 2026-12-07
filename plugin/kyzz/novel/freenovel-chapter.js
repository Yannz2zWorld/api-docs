'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Chapter",
  category: "Novel",
  path: "/api/novel/freenovel/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks isi bacaan chapter novel dari FreeNovel",
  parameters: [{"name":"book_id","required":false,"example":"35285074147"},{"name":"chapter_id","required":false,"example":"337828500901"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/chapter", 'GET', values, cdn);
  }
};
