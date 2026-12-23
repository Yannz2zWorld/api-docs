'use strict';
// Halaman channel YouTube versi desktop. Datanya dibaca langsung dari halaman channel.
const path = require('path');
const fs = require('fs');
const { createCanvas, loadImage, GlobalFonts, Path2D } = require('@napi-rs/canvas');
const { readPhoto } = require('./greetingCard');

const ASSET_FOLDER = path.join(__dirname, '..', 'views', 'assets');
for (const weight of ['400', '500', '700']) GlobalFonts.registerFromPath(path.join(ASSET_FOLDER, 'fonts', `YouTube-Roboto${weight}.ttf`), `Yt${weight}`);

// Material Design Icons (Apache 2.0)
const icons = {
    accountCircle: 'M12,19.2C9.5,19.2 7.29,17.92 6,16C6.03,14 10,12.9 12,12.9C14,12.9 17.97,14 18,16C16.71,17.92 14.5,19.2 12,19.2M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z',
    bellOutline: 'M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z',
    checkCircle: 'M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z',
    dotsVertical: 'M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z',
    homeVariant: 'M12,3L20,9V21H15V14H9V21H4V9L12,3Z',
    magnify: 'M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z',
    menu: 'M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z',
    microphone: 'M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z'
};

const WIDTH = 1200;
const HEIGHT = 806;
const SCALE = 1.6;
const THEMES = {
    dark: { page: '#0f0f0f', text: '#f1f1f1', soft: '#aaaaaa', line: '#3a3a3a', chip: '#272727', border: '#303030', search: '#222222', hint: '#8a8a8a', active: '#f1f1f1', activeText: '#0f0f0f', blank: '#5b676d', empty: '#272727' },
    light: { page: '#ffffff', text: '#0f0f0f', soft: '#606060', line: '#dcdcdc', chip: '#f2f2f2', border: '#d3d3d3', search: '#f8f8f8', hint: '#757575', active: '#0f0f0f', activeText: '#ffffff', blank: '#a9b7be', empty: '#ececec' }
};
const REQUEST_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept-Language': 'id-ID,id;q=0.9',
    Cookie: 'SOCS=CAI'
};

function publicError(statusCode, publicMessage) {
    return Object.assign(new Error(publicMessage), { statusCode, publicMessage });
}

// semua nilai dengan nama tertentu di dalam data halaman
function findAll(value, key, result = []) {
    if (!value || typeof value !== 'object') return result;
    if (!Array.isArray(value) && value[key] !== undefined) result.push(value[key]);
    for (const child of Object.values(value)) findAll(child, key, result);
    return result;
}

// "@nama", "nama", id channel UC..., atau link channel
function readChannelPath(input) {
    let decoded = String(input || '').trim();
    try {
        decoded = decodeURIComponent(decoded);
    } catch {
        throw publicError(400, 'Username channel-nya nggak valid. Contoh: @YouTube');
    }
    const value = decoded.replace(/^(https?:\/\/)?(www\.|m\.)?youtube\.com\//i, '').split(/[?#]/)[0];
    const match = value.match(/^(?:channel\/)?(UC[\w-]{22})(?:\/|$)/) || value.match(/^@?([\p{L}\p{N}._·-]{2,60})(?:\/|$)/u);
    if (!match) throw publicError(400, 'Username channel-nya nggak valid. Contoh: @YouTube');
    return /^UC[\w-]{22}$/.test(match[1]) ? `channel/${match[1]}` : `@${encodeURIComponent(match[1])}`;
}

const biggest = (sources) => [...(sources || [])].sort((first, second) => (second.width || 0) - (first.width || 0))[0]?.url;
const cleanSpaces = (value) => String(value || '').replace(/[\u200e\u200f\u2068\u2069]/g, '').replace(/\s+/g, ' ').trim();

const VIDEOS_TAB = 'EgZ2aWRlb3PyBgQKAjoA';
const channelNotFound = () => publicError(404, 'Channel-nya nggak ketemu. Cek lagi username-nya.');
const readHeader = (pageData) => pageData?.header && findAll(pageData.header, 'pageHeaderViewModel')[0];

async function readFromPage(channelPath) {
    const response = await fetch(`https://www.youtube.com/${channelPath}/videos?hl=id&gl=ID`, { headers: REQUEST_HEADERS, signal: AbortSignal.timeout(12000) });
    if (response.status === 404) throw channelNotFound();
    const found = (await response.text()).match(/var ytInitialData = (\{.*?\});<\/script>/s);
    return found && JSON.parse(found[1]);
}

// cadangan: YouTube kadang ngirim halaman tanpa data channel
async function readFromBrowse(channelPath) {
    const request = async (action, body) => {
        const response = await fetch(`https://www.youtube.com/youtubei/v1/${action}?prettyPrint=false`, {
            method: 'POST',
            headers: { ...REQUEST_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: '2.20261201.01.00', hl: 'id', gl: 'ID' } }, ...body }),
            signal: AbortSignal.timeout(12000)
        });
        if (response.status === 404) throw channelNotFound();
        return response.json();
    };
    const resolved = await request('navigation/resolve_url', { url: `https://www.youtube.com/${channelPath}` });
    const browseId = resolved.endpoint?.browseEndpoint?.browseId;
    return browseId ? request('browse', { browseId, params: VIDEOS_TAB }) : null;
}

// "876 x ditonton" -> "876", "1 bulan yang lalu" -> "1 bln lalu"
const SHORT_UNITS = { detik: 'dtk', menit: 'mnt', jam: 'j', hari: 'h', minggu: 'mgg', bulan: 'bln', tahun: 'thn' };
const shortenInfo = (value) => value.replace(/ x ditonton$/, '').replace(/^(\d+) (\S+) yang lalu$/, (whole, count, unit) => `${count} ${SHORT_UNITS[unit] || unit} lalu`);

async function readChannel(input) {
    const channelPath = readChannelPath(input);
    let pageData;
    let header;
    for (const readSource of [readFromPage, readFromBrowse, readFromPage]) {
        try {
            pageData = await readSource(channelPath);
            header = readHeader(pageData);
        } catch (error) {
            if (error.statusCode === 404) throw error;
        }
        if (header) break;
    }
    if (!header) throw new Error('Halaman channel nggak kebaca');
    const parts = findAll(header.metadata, 'metadataParts').flat();
    const labels = parts.map((part) => cleanSpaces(part.accessibilityLabel || part.text?.content));
    return {
        name: cleanSpaces(findAll(header.title, 'content')[0] || pageData.header.pageHeaderRenderer?.pageTitle),
        verified: findAll(header.title, 'imageName').some((imageName) => /CHECK_CIRCLE/.test(imageName)),
        handle: cleanSpaces(parts.map((part) => part.text?.content).find((content) => /^\W*@/.test(content || '')) || ''),
        stats: labels.filter((label) => /subscriber|video/i.test(label) && !label.startsWith('@')).join(', '),
        description: cleanSpaces(pageData.metadata?.channelMetadataRenderer?.description),
        avatar: biggest(findAll(header.image, 'sources')[0]),
        banner: biggest(findAll(header.banner, 'sources')[0]),
        videos: findAll(pageData.contents, 'richItemRenderer').map((item) => item.content?.lockupViewModel).filter(Boolean).slice(0, 4).map((video) => ({
            title: cleanSpaces(video.metadata?.lockupMetadataViewModel?.title?.content),
            thumbnail: biggest(findAll(video.contentImage, 'sources')[0]),
            duration: cleanSpaces(findAll(video.contentImage, 'thumbnailBadgeViewModel')[0]?.text),
            info: findAll(video.metadata, 'metadataParts').flat().map((part) => shortenInfo(cleanSpaces(part.text?.content))).filter(Boolean).slice(-2)
        }))
    };
}

const EMOJI_PATTERN = /(\p{Regional_Indicator}{2}|[#*\d]\ufe0f?\u20e3|\p{Extended_Pictographic}(?:\ufe0f|\p{Emoji_Modifier})?(?:\u200d\p{Extended_Pictographic}(?:\ufe0f|\p{Emoji_Modifier})?)*)/gu;
const emojiImages = new Map();
async function loadEmoji(value) {
    const emojis = [...new Set(String(value).match(EMOJI_PATTERN) || [])].filter((emoji) => !emojiImages.has(emoji)).slice(0, 40);
    await Promise.all(emojis.map(async (emoji) => {
        const codes = [...emoji].map((letter) => letter.codePointAt(0).toString(16));
        const name = (codes.includes('200d') ? codes : codes.filter((code) => code !== 'fe0f')).join('-');
        const image = await readImage(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72/${name}.png`);
        if (image) emojiImages.set(emoji, image);
    }));
}

async function readImage(link) {
    if (!link) return null;
    try {
        const response = await fetch(link, { signal: AbortSignal.timeout(15000) });
        return response.ok ? await loadImage(Buffer.from(await response.arrayBuffer())) : null;
    } catch {
        return null;
    }
}

// bannerLink: gambar dari user, dipakai kalau diisi
async function drawYoutubeChannel(channel, { theme, bannerLink } = {}) {
    const color = THEMES[theme] || THEMES.dark;
    const givenBanner = bannerLink ? await readPhoto(bannerLink).catch(() => null) : null;
    if (bannerLink && !givenBanner) throw publicError(400, 'Gambar banner-nya nggak kebaca.');
    const [avatar, channelBanner, ...thumbnails] = await Promise.all([
        channel.avatar, channel.banner, ...channel.videos.map((video) => video.thumbnail)
    ].map(readImage).concat(loadEmoji([channel.name, channel.description.slice(0, 400), ...channel.videos.map((video) => video.title)].join(' '))));
    const banner = givenBanner || channelBanner;
    const canvas = createCanvas(WIDTH * SCALE, HEIGHT * SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingQuality = 'high';

    const setFont = (size, weight) => (ctx.font = `${size}px Yt${weight}, GreetFallback, GreetJapanese`);
    const splitEmoji = (value) => value.split(EMOJI_PATTERN).filter(Boolean);
    const measure = (value, size) => splitEmoji(value).reduce((width, part) => width + (emojiImages.has(part) ? size * 1.2 : ctx.measureText(part).width), 0);
    const box = (x, y, width, height, fill, radius = 0) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, radius);
        ctx.fill();
    };
    const text = (value, x, y, size, fill, { weight = 400, align = 'left' } = {}) => {
        setFont(size, weight);
        ctx.fillStyle = fill;
        const width = measure(value, size);
        let left = align === 'center' ? x - width / 2 : x;
        for (const part of splitEmoji(value)) {
            if (emojiImages.has(part)) {
                ctx.drawImage(emojiImages.get(part), left + size * 0.06, y - size * 0.92, size * 1.1, size * 1.1);
                left += size * 1.2;
            } else {
                ctx.fillText(part, left, y);
                left += ctx.measureText(part).width;
            }
        }
        return width;
    };
    // potong teks jadi beberapa baris, sisanya diganti titik-titik
    const wrap = (value, max, size, weight, limit, ending = '...') => {
        setFont(size, weight);
        const words = value.split(' ').flatMap((word) => (measure(word, size) > max ? word.match(/.{1,12}/gu) : word));
        const lines = [''];
        while (words.length) {
            const next = `${lines[lines.length - 1]} ${words[0]}`.trim();
            if (measure(next, size) <= max) {
                lines[lines.length - 1] = next;
                words.shift();
            } else if (lines.length < limit) lines.push('');
            else break;
        }
        if (words.length) {
            let last = [...`${lines[limit - 1]} ${words[0]}`];
            while (last.length && measure(last.join('') + ending, size) > max) last.pop();
            lines[limit - 1] = last.join('').trimEnd() + (ending === '...' ? ending : '');
        }
        return lines;
    };
    const icon = (name, x, y, size, fill) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size / 24, size / 24);
        ctx.fillStyle = fill;
        ctx.fill(new Path2D(icons[name]));
        ctx.restore();
    };
    const cover = (image, x, y, width, height, radius) => {
        box(x, y, width, height, color.empty, radius);
        if (!image) return;
        const scale = Math.max(width / image.width, height / image.height);
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, radius);
        ctx.clip();
        ctx.drawImage(image, x + (width - image.width * scale) / 2, y + (height - image.height * scale) / 2, image.width * scale, image.height * scale);
        ctx.restore();
    };
    const showAvatar = (x, y, size) => {
        if (avatar) return cover(avatar, x, y, size, size, size / 2);
        ctx.save();
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, 7);
        ctx.clip();
        box(x, y, size, size, color.blank);
        box(x + size * 0.32, y + size * 0.22, size * 0.36, size * 0.36, '#ffffff', size * 0.18);
        box(x + size * 0.16, y + size * 0.65, size * 0.68, size * 0.68, '#ffffff', size * 0.34);
        ctx.restore();
    };

    box(0, 0, WIDTH, HEIGHT, color.page);

    // baris atas
    icon('menu', 13, 16, 24, color.text);
    const logo = fs.readFileSync(path.join(ASSET_FOLDER, 'youtube-wordmark.svg'), 'utf8').replace(/fill="#282828"/i, `fill="${color.text}"`).replace(/#FF0000/i, '#ff0033').replace('width="512px" height="116px"', 'width="1024px" height="232px"');
    ctx.drawImage(await loadImage(Buffer.from(logo)), 54, 16.5, 106, 24);
    ctx.lineWidth = 1;
    ctx.strokeStyle = color.border;
    ctx.beginPath();
    ctx.roundRect(336.5, 9.5, 383, 37, [19, 0, 0, 19]);
    ctx.stroke();
    ctx.fillStyle = color.search;
    ctx.beginPath();
    ctx.roundRect(719.5, 9.5, 56, 37, [0, 19, 19, 0]);
    ctx.fill();
    ctx.stroke();
    text('Search', 353, 33, 14.5, color.hint);
    icon('magnify', 737, 17.5, 21, color.text);
    box(788, 9, 38, 38, color.chip, 19);
    icon('microphone', 797, 18, 20, color.text);
    box(1001, 11, 79, 34, color.chip, 17);
    text('+ Create', 1040.5, 33, 14, color.text, { weight: 500, align: 'center' });
    icon('bellOutline', 1100, 16, 24, color.text);
    showAvatar(1144, 12, 32);

    // menu kiri
    [['homeVariant', 'Home'], ['shorts', 'Shorts'], ['subscriptions', 'Subscriptions'], ['accountCircle', 'You']].forEach(([name, label], index) => {
        const top = 71 + index * 56;
        if (name === 'shorts') {
            ctx.fillStyle = color.text;
            ctx.save();
            ctx.translate(48, top + 12);
            ctx.rotate(-0.45);
            box(-9, -7.8, 15, 8.6, color.text, 4.3);
            box(-6, -0.8, 15, 8.6, color.text, 4.3);
            ctx.restore();
            ctx.fillStyle = color.page;
            ctx.beginPath();
            ctx.moveTo(45.6, top + 8.4);
            ctx.lineTo(51.8, top + 12);
            ctx.lineTo(45.6, top + 15.6);
            ctx.fill();
        } else if (name === 'subscriptions') {
            ctx.strokeStyle = color.text;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(39, top + 9, 18, 12, 1.5);
            ctx.stroke();
            box(41, top + 5.5, 14, 1.5, color.text);
            box(43.5, top + 2.5, 9, 1.5, color.text);
            ctx.fillStyle = color.text;
            ctx.beginPath();
            ctx.moveTo(46, top + 12);
            ctx.lineTo(51.5, top + 15);
            ctx.lineTo(46, top + 18);
            ctx.fill();
        } else icon(name, 36, top, 24, color.text);
        text(label, 48, top + 37, 10.5, color.text, { align: 'center' });
    });

    // banner, foto, dan data channel. Tanpa banner, isinya naik ke atas
    const left = 98;
    const width = 1062;
    const shift = banner ? 0 : -190;
    if (banner) cover(banner, left, 66, width, 175, 12);
    showAvatar(left, 265 + shift, 160);
    const nameLine = wrap(channel.name, 820, 35, 700, 1)[0];
    const nameWidth = text(nameLine, 282, 301 + shift, 35, color.text, { weight: 700 });
    if (channel.verified) icon('checkCircle', 282 + nameWidth + 7, 281 + shift, 20, color.soft);
    const { handle, stats } = channel;
    const handleWidth = handle ? text(handle, 282, 330 + shift, 14, color.text) : 0;
    if (stats) text(`${handle ? ' • ' : ''}${stats.replace(/subscriber, /i, 'subscriber • ')}`, 282 + handleWidth, 330 + shift, 14, color.soft);
    let bottom = 339 + shift;
    if (channel.description) {
        const about = wrap(channel.description, 682, 14, 400, 3, '      ...more');
        about.forEach((line, index) => {
            const lineWidth = text(line, 282, 358 + shift + index * 19.6, 14, color.soft);
            if (index === about.length - 1) text('...more', 282 + lineWidth + 4, 358 + shift + index * 19.6, 14, color.text, { weight: 500 });
        });
        bottom = 351 + shift + about.length * 19.6;
    }
    box(282, bottom, 152, 36, color.chip, 18);
    text('Customize channel', 358, bottom + 23, 14, color.text, { weight: 500, align: 'center' });
    box(444, bottom, 127, 36, color.chip, 18);
    text('Manage videos', 507.5, bottom + 23, 14, color.text, { weight: 500, align: 'center' });

    // tab
    const tabTop = Math.max(bottom + 60, 449 + shift);
    let tabX = 100;
    for (const label of ['Home', 'Videos', 'Shorts', 'Live', 'Playlists', 'Posts']) {
        const active = label === 'Videos';
        const tabWidth = text(label, tabX, tabTop + 33, 16, active ? color.text : color.soft, { weight: 500 });
        if (active) box(tabX - 2, tabTop + 47, tabWidth + 4, 3, color.text, 1.5);
        tabX += tabWidth + 30;
    }
    icon('magnify', tabX + 3, tabTop + 16, 21, color.soft);
    box(left, tabTop + 49.5, width, 1, color.line);
    let chipX = left;
    ['Latest', 'Popular', 'Oldest'].forEach((label, index) => {
        setFont(14, 500);
        const chipWidth = ctx.measureText(label).width + 24;
        box(chipX, tabTop + 66, chipWidth, 28, index ? color.chip : color.active, 8);
        text(label, chipX + chipWidth / 2, tabTop + 85, 14, index ? color.text : color.activeText, { weight: 500, align: 'center' });
        chipX += chipWidth + 8;
    });

    // 4 video terbaru
    const videoTop = tabTop + 116;
    const videoWidth = (width - 3 * 14) / 4;
    const videoHeight = (videoWidth * 9) / 16;
    channel.videos.forEach((video, index) => {
        const x = left + index * (videoWidth + 14);
        cover(thumbnails[index], x, videoTop, videoWidth, videoHeight, 8);
        if (video.duration) {
            setFont(12, 500);
            const durationWidth = ctx.measureText(video.duration).width + 8;
            box(x + videoWidth - durationWidth - 6, videoTop + videoHeight - 24, durationWidth, 18, 'rgba(0,0,0,0.8)', 4);
            text(video.duration, x + videoWidth - durationWidth - 2, videoTop + videoHeight - 11, 12, '#ffffff', { weight: 500 });
        }
        const title = wrap(video.title, videoWidth - 26, 14, 500, 2);
        title.forEach((line, row) => text(line, x, videoTop + videoHeight + 23 + row * 20, 14, color.text, { weight: 500 }));
        icon('dotsVertical', x + videoWidth - 18, videoTop + videoHeight + 9, 18, color.text);
        text(video.info.join(' • '), x, videoTop + videoHeight + 24 + title.length * 20, 12.5, color.soft);
    });
    if (!channel.videos.length) text('This channel has no videos.', left + width / 2, videoTop + 70, 15, color.soft, { align: 'center' });

    // buang ruang kosong di bawah
    const usedHeight = Math.min(HEIGHT, Math.ceil(videoTop + videoHeight + 86));
    const result = createCanvas(WIDTH * SCALE, usedHeight * SCALE);
    result.getContext('2d').drawImage(canvas, 0, 0);
    return result.toBuffer('image/jpeg', 95);
}

module.exports = { readChannel, drawYoutubeChannel };
