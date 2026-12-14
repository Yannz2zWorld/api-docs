'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Free Fire Stalk",
  category: "Stalker",
  path: "/api/stalker/freefire",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Free Fire Stalk dari username/ID.",
  parameters: [
    { name: "UID", required: true, description: "UID" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/freefire", 'GET', values, cdn);
  }
};
