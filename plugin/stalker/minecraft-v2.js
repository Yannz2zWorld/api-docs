'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Minecraft Stalk",
  category: "Stalker",
  path: "/api/stalker/minecraft-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek profil akun Minecraft Java Edition (UUID, skin, avatar, body render) berdasarkan username.",
  parameters: [{"name":"username","required":true,"example":"Notch","description":"Username akun Minecraft Java Edition"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/minecraft", 'GET', values, cdn);
  }
};
