'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "SSWeb (Website Screenshot)",
  category: "Tools",
  path: "/api/tools/ssweb",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Takes a high-quality screenshot of a given URL for desktop, tablet, or mobile devices.",
  parameters: [
    {name: "url",required: true,description: "URL of the website to screenshot"},
    {name: "device",required: false,description: "Device emulation (desktop, tablet, mobile)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/ssweb', 'GET', values, cdn);
  }
};
