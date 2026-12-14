'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Fake Profil FF",
  category: "Maker",
  path: "/api/maker/fakeprofff",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Fake Profil FF.",
  parameters: [
    { name: "name", required: true, description: "Nama" },
    { name: "version", required: false, description: "Pilihan: 1, 2" },
    { name: "template", required: false, description: "Pilihan: 1, 2, 3, 4, 5, 6, 7, 8, 9" },
    { name: "country", required: false, description: "country" },
    { name: "likes", required: false, description: "likes" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/fakeprofff", 'GET', values, cdn);
  }
};
