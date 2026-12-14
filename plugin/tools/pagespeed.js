'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Google PageSpeed Insights",
  category: "Tools",
  path: "/api/tools/pagespeed",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Comprehensive website performance, SEO, Accessibility, and Core Web Vitals audit using Google PageSpeed Insights API.",
  parameters: [
    {name: "url",required: true,description: "url"},
    {name: "strategy",required: false,example: "mobile",description: "strategy"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/pagespeed', 'GET', values, cdn);
  }
};
