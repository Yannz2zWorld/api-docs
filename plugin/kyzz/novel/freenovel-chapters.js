'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FreeNovel Chapters",
  category: "Novel",
  path: "/api/novel/freenovel/chapters",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar seluruh chapter novel dari FreeNovel",
  parameters: [{"name":"book_id","required":false,"example":"35285074147"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/freenovel/chapters", 'GET', values, cdn);
  }
};
