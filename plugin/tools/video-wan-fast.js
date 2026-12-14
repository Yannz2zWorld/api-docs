'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Wan-Fast AI Image to Video",
  category: "Tools",
  path: "/api/tools/video/wan/fast",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate AI video from an input image and prompt using Wan-2.2-5B-Fast model via proxy pool bypass. Returns task_id for checking status at /info/wan.",
  parameters: [
    {name: "image",required: true,description: "Image file upload, URL, or Base64 string"},
    {name: "prompt",required: true,description: "Text prompt describing animation / video movement"},
    {name: "aspectRatio",required: false,description: "Aspect ratio: 16:9, 9:16, or 1:1 (default 16:9)"},
    {name: "wait",required: false,description: "Wait until video rendering completes and return videoUrl directly (boolean)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/video/wan/fast', 'POST', values, cdn);
  }
};
