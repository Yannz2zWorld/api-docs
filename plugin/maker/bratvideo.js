'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Brat Video Generator",
  category: "Maker",
  path: "/api/maker/bratvideo",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Brat Video Generator.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "raw", required: false, description: "raw" },
    { name: "text", required: true, description: "Teks" },
    { name: "emoji", required: false, description: "Pilihan: apple, google, twitter" },
    { name: "speed", required: false, description: "speed" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/bratvideo", 'GET', values, cdn);
  }
};
