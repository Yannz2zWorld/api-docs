'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Motion Photo",
  category: "Maker",
  path: "/api/maker/motionphoto",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Motion Photo.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "target", required: false, description: "Pilihan: android, iphone, both" },
    { name: "start", required: false, description: "start" },
    { name: "duration", required: false, description: "duration" },
    { name: "mute", required: false, description: "Pilihan: 0, 1" },
    { name: "name", required: false, description: "Nama" },
    { name: "mediaUrl", required: true, example: "https://www.tiktok.com/@tiktok/video/7106594312292453675", description: "mediaUrl" },
    { name: "cover", required: false, description: "cover" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/motionphoto", 'GET', values, cdn);
  }
};
