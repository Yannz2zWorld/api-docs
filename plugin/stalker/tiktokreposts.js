'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Reposts",
  category: "Stalker",
  path: "/api/stalker/tiktokreposts",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil TikTok Reposts dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "tiktok", description: "Username" },
    { name: "count", required: false, description: "count" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/tiktokreposts", 'GET', values, cdn);
  }
};
