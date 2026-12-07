'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Steam Stalk",
  category: "Stalker",
  path: "/api/stalker/steam-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek profil akun Steam (SteamID64, nickname, status online, avatar, lokasi, bio) berdasarkan username/vanity atau SteamID64.",
  parameters: [{"name":"username","required":true,"example":"gabelogannewell","description":"Username (custom URL) atau SteamID64"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/steam", 'GET', values, cdn);
  }
};
