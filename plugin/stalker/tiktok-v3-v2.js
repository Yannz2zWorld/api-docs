'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "TikTok Stalk",
  category: "Stalker",
  path: "/api/stalker/tiktok-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek profil akun TikTok (nickname, avatar, bio, followers, following, likes, video count) secara langsung.",
  parameters: [{"name":"username","required":true,"example":"mrbeast","description":"Username TikTok (tanpa atau dengan @)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/tiktok", 'GET', values, cdn);
  }
};
