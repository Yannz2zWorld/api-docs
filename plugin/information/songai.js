'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Song AI Task Info",
  category: "Information",
  path: "/api/information/songai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check the status and result of a Song AI generation task using task_id (no apikey required).",
  parameters: [
    {name: "task_id",required: true,description: "Task ID returned from /ai/songai"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/songai', 'GET', values, cdn);
  }
};
