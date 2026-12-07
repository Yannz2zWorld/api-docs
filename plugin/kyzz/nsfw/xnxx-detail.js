'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Video Detail",
  category: "Nsfw",
  path: "/api/nsfw/xnxx/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil detail video XNXX beserta link stream/download",
  parameters: [{"name":"url","required":true,"example":"https://www.xnxx.com/video-1i113s4b/big_titty_step_mom_sex_accident"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/xnxx/detail", 'GET', values, cdn);
  }
};
