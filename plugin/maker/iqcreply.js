'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "IQC Reply",
  category: "Maker",
  path: "/api/maker/iqcreply",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin IQC Reply.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "quoted", required: false, description: "quoted" },
    { name: "text", required: true, description: "Teks" },
    { name: "sender", required: false, description: "sender" },
    { name: "time", required: false, description: "time" },
    { name: "battery", required: false, description: "battery" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/iqcreply", 'GET', values, cdn);
  }
};
