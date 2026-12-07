'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Channel Stalker V2",
  category: "Stalker",
  path: "/api/stalker/youtube-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil dan statistik channel YouTube (subscribers, total video, avatar HD, banner, ID channel, deskripsi)",
  parameters: [{"name":"username","required":true,"example":"MrBeast"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/youtube", 'GET', values, cdn);
  }
};
