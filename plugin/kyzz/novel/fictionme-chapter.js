'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Chapter",
  category: "Novel",
  path: "/api/novel/fictionme/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks bacaan chapter dari novel FictionMe",
  parameters: [{"name":"book_slug","required":false,"example":"the-vikings-mate-hunt"},{"name":"chapter_slug","required":false,"example":"chapter-2"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/chapter", 'GET', values, cdn);
  }
};
