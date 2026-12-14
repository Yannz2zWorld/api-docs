'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "TikTok Profile iPhone",
  category: "Maker",
  path: "/api/maker/profiletiktok-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin TikTok Profile iPhone.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "name", required: true, description: "Nama" },
    { name: "user", required: false, example: "tiktok", description: "Username" },
    { name: "following", required: false, description: "following" },
    { name: "followers", required: false, description: "followers" },
    { name: "likes", required: false, description: "likes" },
    { name: "bio", required: false, description: "bio" },
    { name: "note", required: false, description: "note" },
    { name: "badge", required: false, description: "badge" },
    { name: "story", required: false, description: "story" },
    { name: "tab", required: false, description: "tab" },
    { name: "dot", required: false, description: "dot" },
    { name: "plus", required: false, description: "plus" },
    { name: "imageUrl", required: false, description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/profiletiktok", 'GET', values, cdn);
  }
};
