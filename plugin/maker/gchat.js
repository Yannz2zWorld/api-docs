'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "GChat iMessage",
  category: "Maker",
  path: "/api/maker/gchat",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin GChat iMessage.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "text", required: true, description: "Teks" },
    { name: "time", required: false, description: "time" },
    { name: "bubbleTime", required: false, description: "bubbleTime" },
    { name: "network", required: false, description: "Pilihan: 4G, 5G, LTE, 3G, wifi, none" },
    { name: "signal", required: false, description: "Pilihan: 0, 1, 2, 3, 4" },
    { name: "battery", required: false, description: "battery" },
    { name: "charging", required: false, description: "Pilihan: false, true" },
    { name: "reactions", required: false, description: "reactions" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/gchat", 'GET', values, cdn);
  }
};
