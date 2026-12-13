'use strict';
const { readYoutubeAudio } = require('../../lib/apicloudProxy');

module.exports = {
  name: 'YouTube-MP3',
  category: 'Downloader',
  path: '/api/downloader/ytmp3',
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: 'Download MP3 dari YouTube',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    // sumber lama (nexray/kyzz/dinonic) ngasih link mp3 yang udah mati, jadi pakai api-cloud
    const audio = await readYoutubeAudio(values.url, cdn);
    return { title: audio.title, duration: audio.duration, filesize: audio.size, url: audio.url };
  }
};
