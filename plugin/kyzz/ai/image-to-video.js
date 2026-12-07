'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Image to Video",
  category: "Ai",
  path: "/api/ai/image-to-video",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Convert a static image into an animated video using Stable Video Diffusion / Wan2.2",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"prompt","required":false,"example":"camera panning left slowly"},{"name":"filter","required":false,"example":"none","description":"pilihan: cinematic, anime, 3d-render, oil-painting, watercolor, sketch, none"},{"name":"duration","required":false},{"name":"ratio","required":false,"description":"pilihan: 16:9, 9:16, 1:1, 4:3, 3:2"},{"name":"motion","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/image-to-video", 'POST', values, cdn, ["file"]);
  }
};
