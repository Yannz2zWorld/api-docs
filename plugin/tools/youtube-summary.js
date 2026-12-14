'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "YouTube Video AI Summarizer",
  category: "Tools",
  path: "/api/tools/youtube/summary",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate comprehensive AI summary, key takeaways, and timeline analysis for any YouTube video URL.",
  parameters: [
    {name: "url",required: true,description: "YouTube video URL (e.g. https://www.youtube.com/watch?v=...)"},
    {name: "language",required: false,example: "id",description: "Language enum: id, en, ms, ja, ko, zh, es, fr, de, ar, ru, pt, hi"},
    {name: "key_moments",required: false,description: "Include key moments timeline (true or false)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/youtube/summary', 'GET', values, cdn);
  }
};
