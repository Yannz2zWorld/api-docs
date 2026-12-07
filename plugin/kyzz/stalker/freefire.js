'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire Stalker V2",
  category: "Stalker",
  path: "/api/stalker/freefire-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk detail akun Garena Free Fire (Nickname, Level, Rank, Avatar, Pet, Guild) berdasarkan UID / Player ID",
  parameters: [{"name":"id","required":true,"example":"12345678"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/freefire", 'GET', values, cdn);
  }
};
