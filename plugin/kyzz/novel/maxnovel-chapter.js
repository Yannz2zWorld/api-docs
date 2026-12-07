'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Maxnovel Chapter",
  category: "Novel",
  path: "/api/novel/maxnovel/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca teks bab novel dari MaxNovel",
  parameters: [{"name":"bookId","required":true,"example":"67e37016b13d802f41eede62"},{"name":"chapterId","required":true,"example":"67e370315f8e324859b3af96"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/maxnovel/chapter", 'GET', values, cdn);
  }
};
