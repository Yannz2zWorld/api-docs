'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Stalker",
  category: "Stalker",
  path: "/api/stalker/tiktok-v4",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil TikTok Stalker dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "tiktok", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/tiktok", 'GET', values, cdn);
  }
};
