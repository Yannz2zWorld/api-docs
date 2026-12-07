'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Roblox Stalk",
  category: "Stalker",
  path: "/api/stalker/roblox-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek profil lengkap pemain Roblox (avatar, bio, badges, friends, followers, groups) berdasarkan username atau User ID.",
  parameters: [{"name":"username","required":true,"example":"Roblox","description":"Username atau User ID pemain Roblox"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/roblox", 'GET', values, cdn);
  }
};
