'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Kok Bisa Peak Thumbnail",
  category: "Maker",
  path: "/api/maker/peak",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Kok Bisa Peak Thumbnail.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "channel", required: false, description: "channel" },
    { name: "views", required: false, description: "views" },
    { name: "time", required: false, description: "time" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/peak", 'GET', values, cdn);
  }
};
