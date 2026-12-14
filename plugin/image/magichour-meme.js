'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Magic Hour AI Meme Generator",
  category: "Image",
  path: "/api/image/magichour/meme",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate viral & funny AI memes automatically by providing a topic and selecting a popular meme template.",
  parameters: [
    {name: "topic",required: true,description: "Topic or storyline for the meme (e.g. 'When the code finally works')"},
    {name: "template",required: false,example: "Drake Hotline Bling",description: "Popular meme template used (default: 'Drake Hotline Bling')"},
    {name: "search_web",required: false,example: "true",description: "Use web search for recent trend context (default: false)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/magichour/meme', 'GET', values, cdn);
  }
};
