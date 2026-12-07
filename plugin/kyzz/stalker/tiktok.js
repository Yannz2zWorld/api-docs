'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Stalker V2",
  category: "Stalker",
  path: "/api/stalker/tiktok-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil TikTok berdasarkan username: info akun, followers, video count, dan bio",
  parameters: [{"name":"username","required":true,"example":"mrbeast"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/tiktok", 'GET', values, cdn);
  }
};
