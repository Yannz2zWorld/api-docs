'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

// Urutan: snaptik.fi -> ssstik.io -> nexray. Kalau semuanya gagal, API lanjut ke cadangan (kyzz, dinonic).
const BROWSER_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const SCRAPER_TIMEOUT_MS = 20000;

async function downloadFromSnaptik(url) {
  const response = await fetch('https://snaptik.fi/api/tiktok', {
    method: 'POST',
    headers: {
      'User-Agent': BROWSER_USER_AGENT,
      'Content-Type': 'application/json',
      Origin: 'https://snaptik.fi',
      Referer: 'https://snaptik.fi/id/download-tiktok-video'
    },
    body: JSON.stringify({ url }),
    signal: AbortSignal.timeout(SCRAPER_TIMEOUT_MS)
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || data.error) throw new Error((data && data.error) || `snaptik HTTP ${response.status}`);

  const downloadLinks = data.download_link || {};
  const isSlideshow = Array.isArray(downloadLinks.no_watermark);
  const author = data.author || {};
  const statistics = data.statistics || {};
  return {
    source: 'snaptik',
    type: isSlideshow ? 'images' : 'video',
    title: data.title || '',
    duration: data.duration || null,
    author: { username: author.uniqueId || '', nickname: author.nickname || '', avatar: author.avatar || '' },
    stats: {
      views: statistics.play_count ?? null,
      likes: statistics.digg_count ?? null,
      comments: statistics.comment_count ?? null,
      shares: statistics.share_count ?? null
    },
    cover: data.cover || '',
    video: isSlideshow ? null : downloadLinks.no_watermark || null,
    video_hd: downloadLinks.no_watermark_hd || null,
    images: isSlideshow ? downloadLinks.no_watermark : [],
    mp3: downloadLinks.mp3 || null
  };
}

function unescapeHtml(text) {
  return text ? text.replace(/&amp;/g, '&') : text;
}

async function downloadFromSsstik(url) {
  const pageResponse = await fetch('https://ssstik.io/id', { headers: { 'User-Agent': BROWSER_USER_AGENT }, signal: AbortSignal.timeout(SCRAPER_TIMEOUT_MS) });
  const page = await pageResponse.text();
  const tokenMatch = page.match(/s_tt\s*=\s*'([^']+)'/);
  if (!tokenMatch) throw new Error('token ssstik tidak ditemukan');

  const response = await fetch('https://ssstik.io/abc?url=dl', {
    method: 'POST',
    headers: {
      'User-Agent': BROWSER_USER_AGENT,
      'Content-Type': 'application/x-www-form-urlencoded',
      'HX-Request': 'true',
      'HX-Current-URL': 'https://ssstik.io/id',
      Origin: 'https://ssstik.io',
      Referer: 'https://ssstik.io/id'
    },
    body: new URLSearchParams({ id: url, locale: 'id', tt: tokenMatch[1] }),
    signal: AbortSignal.timeout(SCRAPER_TIMEOUT_MS)
  });
  const html = await response.text();
  const videoMatch = html.match(/href="([^"]+)"[^>]*class="[^"]*without_watermark(?!_hd)/);
  const musicMatch = html.match(/href="([^"]+)"[^>]*class="[^"]*download_link music/);
  const nicknameMatch = html.match(/<h2[^>]*>([^<]*)<\/h2>/);
  const video = videoMatch ? unescapeHtml(videoMatch[1]) : null;
  const mp3 = musicMatch ? unescapeHtml(musicMatch[1]) : null;
  if (!video && !mp3) throw new Error('ssstik tidak memberikan link');

  return {
    source: 'ssstik',
    type: 'video',
    title: '',
    duration: null,
    author: { username: '', nickname: nicknameMatch ? nicknameMatch[1] : '', avatar: '' },
    stats: { views: null, likes: null, comments: null, shares: null },
    cover: '',
    video,
    video_hd: null,
    images: [],
    mp3
  };
}

module.exports = {
  name: 'TikTok',
  category: 'Downloader',
  path: '/api/downloader/tiktok',
  method: 'GET',
  premium: false,
  source: 'local',
  description: 'Download video/foto dari TikTok',
  parameters: [{ name: 'url', required: true }],
  async run({ values, cdn }) {
    const url = String(values.url || '').trim();
    if (!/tiktok\.com/i.test(url)) {
      const inputError = new Error('Link TikTok tidak valid');
      inputError.statusCode = 400;
      inputError.publicMessage = 'Link TikTok tidak valid.';
      throw inputError;
    }
    const scraperErrors = [];
    for (const scraper of [downloadFromSnaptik, downloadFromSsstik]) {
      try {
        return await scraper(url);
      } catch (error) {
        scraperErrors.push(error.message);
      }
    }
    console.error('Scraper TikTok gagal:', scraperErrors.join(' | '));
    return proxyNexray('/downloader/tiktok', 'GET', values, cdn);
  }
};
