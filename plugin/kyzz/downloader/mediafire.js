'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MediaFire Downloader",
  category: "Downloader",
  path: "/api/download/mediafire",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil link download langsung, nama file, dan ukuran dari url MediaFire",
  parameters: [{"name":"url","required":true,"example":"https://www.mediafire.com/file/xi0o3m9rhs3yr1z/ELAINA+V3+THE+PRIMARY.zip/file"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/mediafire", 'GET', values, cdn);
  }
};
