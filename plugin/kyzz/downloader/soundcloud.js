'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoundCloud Downloader",
  category: "Downloader",
  path: "/api/download/soundcloud",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download dan stream audio dari SoundCloud dengan metadata lengkap",
  parameters: [{"name":"url","required":true,"example":"https://on.soundcloud.com/lApY5rJPhW1pOFMVZQ"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/soundcloud", 'GET', values, cdn);
  }
};
