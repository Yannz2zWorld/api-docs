'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass CutWin",
  category: "Bypass",
  path: "/api/bypass/cutwin",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass CutWin shortlinks (cutw.in, cutwin.com, cutwin.net, cutwin.org, cutwin.cz) and extract direct destination URL automatically.",
  parameters: [
    {name: "url",required: true,description: "CutWin short URL to bypass"},
    {name: "wait",required: false,description: "Optional wait time before request in milliseconds"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/cutwin', 'GET', values, cdn);
  }
};
