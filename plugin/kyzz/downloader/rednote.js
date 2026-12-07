'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Rednote / Xiaohongshu Media Downloader",
  category: "Downloader",
  path: "/api/download/rednote",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download video dan gambar dari postingan Xiaohongshu / Rednote",
  parameters: [{"name":"url","required":true,"example":"http://xhslink.com/a/h87m72mN37S1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/rednote", 'GET', values, cdn);
  }
};
