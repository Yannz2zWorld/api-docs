'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Profile 2",
  category: "Maker",
  path: "/api/maker/profiletiktok",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin TikTok Profile 2.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "name", required: true, description: "Nama" },
    { name: "username", required: false, example: "tiktok", description: "Username" },
    { name: "following", required: false, description: "following" },
    { name: "followers", required: false, description: "followers" },
    { name: "likes", required: false, description: "likes" },
    { name: "bio", required: false, description: "bio" },
    { name: "story", required: false, description: "story" },
    { name: "banner", required: false, description: "banner" },
    { name: "avatar", required: false, example: "https://httpbin.org/image/jpeg", description: "avatar" },
    { name: "background", required: false, description: "background" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/profiletiktok2", 'GET', values, cdn);
  }
};
