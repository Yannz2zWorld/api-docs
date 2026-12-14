'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Wan AI Video Task Info",
  category: "Information",
  path: "/api/information/wan",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Check the status and result of a Wan-Fast AI video generation task using task_id (no apikey required).",
  parameters: [
    {name: "task_id",required: true,description: "Task ID returned from /video/wan-fast"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/wan', 'GET', values, cdn);
  }
};
