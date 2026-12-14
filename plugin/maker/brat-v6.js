'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Brat Video Viral",
  category: "Maker",
  path: "/api/maker/brat-v6",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Brat Video Viral.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/brat2", 'GET', values, cdn);
  }
};
