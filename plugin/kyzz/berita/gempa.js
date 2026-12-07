'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Info Gempa BMKG",
  category: "Berita",
  path: "/api/news/gempa",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mendapatkan data gempa terbaru (autogempa, gempaterkini, gempadirasakan) dari BMKG beserta URL Shakemap",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/gempa", 'GET', values, cdn);
  }
};
