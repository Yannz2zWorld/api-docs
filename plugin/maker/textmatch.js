'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Text Match Cut",
  category: "Maker",
  path: "/api/maker/textmatch",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Text Match Cut.",
  parameters: [
    { name: "teks", required: false, description: "teks" },
    { name: "ratio", required: false, example: "9:16", description: "ratio" },
    { name: "sound", required: false, example: "paper", description: "sound" },
    { name: "id", required: true, description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/textmatch", 'GET', values, cdn);
  }
};
