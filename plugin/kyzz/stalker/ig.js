'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Instagram Stalker",
  category: "Stalker",
  path: "/api/stalker/ig",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil metadata profil (followers/following/posts/avatar) & stories aktif Instagram",
  parameters: [{"name":"username","required":true,"example":"timothyronaldd"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/ig", 'GET', values, cdn);
  }
};
