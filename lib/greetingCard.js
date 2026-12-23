'use strict';
// Kartu welcome & goodbye, digambar sendiri (tanpa API luar). Dipakai plugin/canvas/greetingcard.js.
const path = require('path');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');

const FONT_FOLDER = path.join(__dirname, '..', 'views', 'assets', 'fonts');
const FONT_NAMES = ['Bangers', 'Dela', 'Japanese', 'Chakra', 'Fredoka', 'Pixel', 'Playfair', 'Caveat', 'Archivo', 'Mono', 'Fallback'];
for (const fontName of FONT_NAMES) GlobalFonts.registerFromPath(path.join(FONT_FOLDER, `Greeting-${fontName}.ttf`), `Greet${fontName}`);

const WIDTH = 1280;
const HEIGHT = 720;

function createTools(ctx) {
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const shape = (points, fill, stroke, lineWidth = 6) => {
        ctx.beginPath();
        points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        if (fill) (ctx.fillStyle = fill), ctx.fill();
        if (stroke) (ctx.strokeStyle = stroke), (ctx.lineWidth = lineWidth), ctx.stroke();
    };
    const roundPath = (x, y, width, height, radius) => {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + width, y, x + width, y + height, radius);
        ctx.arcTo(x + width, y + height, x, y + height, radius);
        ctx.arcTo(x, y + height, x, y, radius);
        ctx.arcTo(x, y, x + width, y, radius);
        ctx.closePath();
    };
    const box = (x, y, width, height, radius, fill, stroke, lineWidth = 6) => {
        roundPath(x, y, width, height, radius);
        if (fill) (ctx.fillStyle = fill), ctx.fill();
        if (stroke) (ctx.strokeStyle = stroke), (ctx.lineWidth = lineWidth), ctx.stroke();
    };
    const circle = (x, y, radius, fill, stroke, lineWidth = 6) => {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        if (fill) (ctx.fillStyle = fill), ctx.fill();
        if (stroke) (ctx.strokeStyle = stroke), (ctx.lineWidth = lineWidth), ctx.stroke();
    };
    // teks mengecil dulu, baru dipotong kalau masih kepanjangan
    const write = (value, x, y, size, font, color, { align = 'left', max = 1200, stroke, strokeWidth = 0, min = 20 } = {}) => {
        let show = String(value);
        const setFont = () => (ctx.font = `${size}px Greet${font}, GreetFallback, GreetJapanese`);
        setFont();
        while (ctx.measureText(show).width > max && size > min) {
            size -= 2;
            setFont();
        }
        while (ctx.measureText(show).width > max) show = `${show.replace(/\.\.\.$/, '').slice(0, -1)}...`;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        if (stroke) (ctx.strokeStyle = stroke), (ctx.lineWidth = strokeWidth), ctx.strokeText(show, x, y);
        ctx.fillStyle = color;
        ctx.fillText(show, x, y);
        return ctx.measureText(show).width;
    };
    const turn = (x, y, angle, draw) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        draw();
        ctx.restore();
    };
    const clip = (makePath, draw) => {
        ctx.save();
        makePath();
        ctx.clip();
        draw();
        ctx.restore();
    };
    const cover = (image, x, y, width, height) => {
        const scale = Math.max(width / image.width, height / image.height);
        ctx.drawImage(image, x + (width - image.width * scale) / 2, y + (height - image.height * scale) / 2, image.width * scale, image.height * scale);
    };
    const roundPhoto = (image, x, y, radius) => clip(() => (ctx.beginPath(), ctx.arc(x, y, radius, 0, Math.PI * 2)), () => cover(image, x - radius, y - radius, radius * 2, radius * 2));
    const halftone = (x, y, width, height, step, color, sizeAt) => {
        ctx.fillStyle = color;
        for (let row = 0; row * step < height; row++)
            for (let column = 0; column * step < width + step; column++) {
                const px = x + column * step + (row % 2) * (step / 2);
                const py = y + row * step;
                const radius = sizeAt((px - x) / width, (py - y) / height) * step * 0.7;
                if (radius > 0.4) ctx.beginPath(), ctx.arc(px, py, radius, 0, Math.PI * 2), ctx.fill();
            }
    };
    const barcode = (x, y, width, height, color, vertical) => {
        ctx.fillStyle = color;
        for (let offset = 0; offset < width; ) {
            const bar = 2 + Math.floor(random() * 4) * 2;
            if (offset + bar <= width) vertical ? ctx.fillRect(x, y + offset, height, bar) : ctx.fillRect(x + offset, y, bar, height);
            offset += bar + 3 + Math.floor(random() * 3) * 2;
        }
    };
    return { random, shape, roundPath, box, circle, write, turn, clip, cover, roundPhoto, halftone, barcode };
}

const styles = {
    cartoon(ctx, data, tool) {
        const INK = '#22223b';
        ctx.fillStyle = '#6fd3ff';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // sinar matahari
        for (let index = 0; index < 18; index += 2) {
            const angle = (index / 18) * Math.PI * 2 + 0.1;
            tool.shape([[330, 330], [330 + Math.cos(angle) * 1500, 330 + Math.sin(angle) * 1500], [330 + Math.cos(angle + 0.35) * 1500, 330 + Math.sin(angle + 0.35) * 1500]], '#8fdfff');
        }
        const cloud = (x, y, size) => {
            const puffs = [[0, 0, 46], [52, -26, 56], [112, -8, 48], [150, 14, 34], [-40, 16, 32]];
            puffs.forEach(([px, py, radius]) => tool.circle(x + px * size, y + py * size, radius * size, INK, INK, 14));
            tool.box(x - 60 * size, y + 6 * size, 240 * size, 44 * size, 20 * size, INK, INK, 14);
            puffs.forEach(([px, py, radius]) => tool.circle(x + px * size, y + py * size, radius * size, '#ffffff'));
            tool.box(x - 60 * size, y + 6 * size, 240 * size, 44 * size, 20 * size, '#ffffff');
        };
        cloud(990, 110, 1);
        cloud(90, 90, 0.7);
        cloud(700, 70, 0.5);
        // bukit
        const hill = (x, y, width, height, color) => {
            ctx.beginPath();
            ctx.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.strokeStyle = INK;
            ctx.stroke();
        };
        hill(1060, 760, 560, 210, '#58c26a');
        hill(260, 790, 640, 220, '#7fdc6b');
        for (const [x, y, color] of [[90, 640, '#ff6b8b'], [560, 672, '#ffd23f'], [1190, 620, '#ff6b8b'], [640, 640, '#ffffff'], [700, 690, '#ff6b8b']]) {
            for (let index = 0; index < 5; index++) tool.circle(x + Math.cos(index * 1.257) * 15, y + Math.sin(index * 1.257) * 15, 11, color, INK, 4);
            tool.circle(x, y, 9, '#ffb01f', INK, 4);
        }
        // foto
        tool.circle(342, 352, 208, INK);
        tool.circle(330, 340, 208, '#ffd23f', INK, 10);
        tool.circle(330, 340, 172, '#ffffff', INK, 8);
        tool.roundPhoto(data.avatar, 330, 340, 168);
        // balon bicara
        tool.box(604, 212, 620, 330, 46, INK);
        tool.box(590, 196, 620, 330, 46, '#ffffff', INK, 9);
        tool.shape([[604, 330], [540, 380], [604, 400]], '#ffffff');
        ctx.beginPath();
        ctx.moveTo(592, 326);
        ctx.lineTo(530, 384);
        ctx.lineTo(592, 404);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 9;
        ctx.stroke();
        tool.turn(900, 190, -0.045, () => {
            tool.write(data.title, 8, 10, 150, 'Bangers', INK, { align: 'center', stroke: INK, strokeWidth: 26, max: 600 });
            tool.write(data.title, 0, 0, 150, 'Bangers', '#ff5470', { align: 'center', stroke: INK, strokeWidth: 16, max: 600 });
        });
        tool.write(data.name, 900, 342, 72, 'Fredoka', INK, { align: 'center', max: 560 });
        tool.write(data.sentence, 900, 408, 34, 'Fredoka', '#5b5b7a', { align: 'center', max: 560 });
        tool.box(735, 446, 330, 56, 28, '#ffd23f', INK, 6);
        tool.write(data.count, 900, 475, 29, 'Fredoka', INK, { align: 'center', max: 300 });
        tool.box(690, 574, 420, 58, 29, '#ffffff', INK, 7);
        tool.write(data.date, 900, 604, 27, 'Fredoka', INK, { align: 'center', max: 380 });
    },

    manga(ctx, data, tool) {
        const INK = '#0c0c0c';
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        const left = [[28, 28], [690, 28], [560, 692], [28, 692]];
        const rightTop = [[716, 28], [1252, 28], [1252, 420], [640, 420]];
        const rightBottom = [[635, 446], [1252, 446], [1252, 692], [586, 692]];
        const path = points => () => (ctx.beginPath(), points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), ctx.closePath());
        // panel kiri: garis kecepatan dan foto
        tool.clip(path(left), () => {
            for (let index = 0; index < 150; index++) {
                const angle = (index / 150) * Math.PI * 2 + tool.random() * 0.03;
                const start = 235 + tool.random() * 90;
                const wide = 0.004 + tool.random() * 0.014;
                tool.shape([[320 + Math.cos(angle) * start, 350 + Math.sin(angle) * start], [320 + Math.cos(angle - wide) * 900, 350 + Math.sin(angle - wide) * 900], [320 + Math.cos(angle + wide) * 900, 350 + Math.sin(angle + wide) * 900]], INK);
            }
            const photo = createCanvas(400, 400);
            const photoCtx = photo.getContext('2d');
            photoCtx.fillStyle = '#ffffff';
            photoCtx.fillRect(0, 0, 400, 400);
            const scale = Math.max(400 / data.avatar.width, 400 / data.avatar.height);
            photoCtx.drawImage(data.avatar, (400 - data.avatar.width * scale) / 2, (400 - data.avatar.height * scale) / 2, data.avatar.width * scale, data.avatar.height * scale);
            const pixels = photoCtx.getImageData(0, 0, 400, 400);
            for (let index = 0; index < pixels.data.length; index += 4) {
                const gray = pixels.data[index] * 0.3 + pixels.data[index + 1] * 0.59 + pixels.data[index + 2] * 0.11;
                const x = (index / 4) % 400;
                const y = Math.floor(index / 1600);
                const dot = (Math.sin((x + y) * 0.9) + Math.sin((x - y) * 0.9)) * 26;
                const tone = gray > 205 ? 255 : gray < 70 ? 12 : gray + dot > 138 ? 255 : 60;
                pixels.data[index] = pixels.data[index + 1] = pixels.data[index + 2] = tone;
            }
            photoCtx.putImageData(pixels, 0, 0);
            tool.circle(320, 350, 218, '#ffffff', INK, 10);
            tool.roundPhoto(photo, 320, 350, 200);
            tool.circle(320, 350, 200, null, INK, 6);
        });
        // panel kanan atas: judul
        tool.clip(path(rightTop), () => {
            tool.halftone(640, 28, 640, 400, 15, INK, (x, y) => Math.max(0, y * 0.95 - 0.12));
            const burst = [];
            for (let index = 0; index < 44; index++) {
                const angle = (index / 44) * Math.PI * 2;
                const size = index % 2 ? 1 : 0.8 + tool.random() * 0.08;
                burst.push([960 + Math.cos(angle) * 285 * size, 222 + Math.sin(angle) * 178 * size]);
            }
            tool.shape(burst, '#ffffff', INK, 8);
        });
        tool.turn(960, 222, -0.06, () => {
            tool.write(data.titleJapanese, 0, -52, 84, 'Japanese', INK, { align: 'center', max: 400 });
            tool.write(data.title, 0, 46, 78, 'Dela', INK, { align: 'center', max: 420 });
        });
        // panel kanan bawah: nama
        tool.write(data.name, 672, 510, 62, 'Dela', INK, { max: 550 });
        ctx.fillStyle = INK;
        ctx.fillRect(664, 556, 560, 5);
        tool.write(data.sentence, 660, 594, 31, 'Archivo', INK, { max: 560 });
        tool.write(`${data.count}  /  ${data.shortDate}`, 654, 645, 26, 'Archivo', '#4a4a4a', { max: 560 });
        [left, rightTop, rightBottom].forEach(points => tool.shape(points, null, INK, 9));
        // efek suara
        tool.turn(118, 612, -0.2, () => tool.write(data.soundJapanese, 0, 0, 96, 'Japanese', INK, { stroke: '#ffffff', strokeWidth: 18, max: 330 }));
    },

    cyber(ctx, data, tool) {
        const YELLOW = '#fcee0a';
        const CYAN = '#02d7f2';
        const RED = '#ff3355';
        ctx.fillStyle = '#0b0d12';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // siluet kota
        for (const [base, color, tall] of [[0, '#12161f', 380], [30, '#181e2a', 260]]) {
            for (let x = -base; x < WIDTH; ) {
                const width = 46 + tool.random() * 70;
                const height = tall * (0.45 + tool.random() * 0.6);
                ctx.fillStyle = color;
                ctx.fillRect(x, HEIGHT - height, width, height);
                if (base)
                    for (let row = HEIGHT - height + 16; row < HEIGHT - 90; row += 20)
                        for (let column = x + 9; column < x + width - 12; column += 16)
                            if (tool.random() > 0.72) (ctx.fillStyle = tool.random() > 0.5 ? '#2c6470' : '#6b6a25'), ctx.fillRect(column, row, 7, 9);
                x += width + 5;
            }
        }
        ctx.fillStyle = 'rgba(2, 215, 242, 0.05)';
        for (let y = 0; y < HEIGHT; y += 5) ctx.fillRect(0, y, WIDTH, 2);
        // foto dalam segi delapan
        const frame = (x, y, width, height, cut) => [[x + cut, y], [x + width, y], [x + width, y + height - cut], [x + width - cut, y + height], [x, y + height], [x, y + cut]];
        tool.shape(frame(78, 150, 400, 420, 56), CYAN);
        const inner = frame(86, 158, 384, 404, 53);
        tool.shape(inner, '#10202b');
        tool.clip(() => (ctx.beginPath(), inner.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), ctx.closePath()), () => {
            tool.cover(data.avatar, 86, 158, 384, 404);
            // potongan gambar bergeser
            for (const [y, height, shift] of [[250, 16, 20], [402, 24, -24], [500, 9, 16]]) ctx.drawImage(ctx.canvas, 86, y, 384, height, 86 + shift, y, 384, height);
            ctx.fillStyle = 'rgba(2, 215, 242, 0.10)';
            for (let y = 158; y < 562; y += 6) ctx.fillRect(86, y, 384, 2);
        });
        for (const [x, y, horizontal, vertical] of [[52, 124, 1, 1], [504, 596, -1, -1]]) {
            ctx.fillStyle = YELLOW;
            ctx.fillRect(horizontal > 0 ? x : x - 74, vertical > 0 ? y : y - 6, 74, 6);
            ctx.fillRect(horizontal > 0 ? x : x - 6, vertical > 0 ? y : y - 74, 6, 74);
        }
        tool.shape([[86, 586], [300, 586], [286, 620], [86, 620]], RED);
        tool.write('ID TERVERIFIKASI', 100, 604, 20, 'Chakra', '#ffffff', { max: 180 });
        // panel kuning
        tool.shape([[560, 150], [1280, 150], [1280, 330], [612, 330], [560, 278]], YELLOW);
        tool.shape([[560, 290], [600, 330], [560, 330]], RED);
        tool.write(data.title, 606, 246, 146, 'Chakra', RED, { max: 600 });
        tool.write(data.title, 598, 242, 146, 'Chakra', '#0b0d12', { max: 600 });
        tool.write('AKSES GRUP // ONLINE', 600, 172, 19, 'Mono', '#0b0d12');
        tool.write(data.name, 560, 398, 70, 'Chakra', '#ffffff', { max: 650 });
        tool.write(data.sentence, 560, 456, 32, 'Chakra', CYAN, { max: 650 });
        tool.shape([[560, 500], [838, 500], [858, 520], [858, 566], [560, 566]], null, CYAN, 3);
        tool.write(data.count, 580, 534, 28, 'Chakra', '#ffffff', { max: 255 });
        tool.shape([[878, 500], [1210, 500], [1210, 546], [1190, 566], [878, 566]], null, YELLOW, 3);
        tool.write(data.shortDate, 898, 534, 28, 'Chakra', '#ffffff', { max: 290 });
        tool.barcode(1010, 612, 200, 44, YELLOW);
        // pita peringatan
        ctx.fillStyle = YELLOW;
        ctx.fillRect(0, 0, WIDTH, 36);
        for (let x = -40; x < WIDTH; x += 56) tool.shape([[x, 36], [x + 28, 36], [x + 64, 0], [x + 36, 0]], '#0b0d12');
    },

    soft(ctx, data, tool) {
        const TEXT = '#7a5c61';
        ctx.fillStyle = '#ffe4e1';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // kotak-kotak kain
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        for (let x = 0; x < WIDTH; x += 80) ctx.fillRect(x, 0, 40, HEIGHT);
        for (let y = 0; y < HEIGHT; y += 80) ctx.fillRect(0, y, WIDTH, 40);
        tool.box(92, 82, 1108, 570, 64, '#f6c9c6');
        tool.box(86, 70, 1108, 570, 64, '#fffaf5');
        ctx.setLineDash([16, 13]);
        tool.box(108, 92, 1064, 526, 48, null, '#f4bdb9', 4);
        ctx.setLineDash([]);
        const flower = (x, y, size, petal, center) => {
            for (let index = 0; index < 5; index++) tool.circle(x + Math.cos(index * 1.257 - 1.57) * size, y + Math.sin(index * 1.257 - 1.57) * size, size * 0.78, petal);
            tool.circle(x, y, size * 0.55, center);
        };
        const leaf = (x, y, angle, size, color) => tool.turn(x, y, angle, () => (ctx.beginPath(), ctx.ellipse(size, 0, size, size * 0.42, 0, 0, Math.PI * 2), (ctx.fillStyle = color), ctx.fill()));
        for (const [x, y, side] of [[110, 100, 1], [1170, 610, -1]]) {
            leaf(x, y, side > 0 ? 0.2 : 3.4, 62, '#b9d8b0');
            leaf(x, y, side > 0 ? 1.35 : 4.5, 62, '#a6cda0');
            leaf(x, y, side > 0 ? 0.8 : 3.95, 52, '#cfe5c4');
            flower(x, y, 34, '#ffb3ba', '#ffe08a');
            flower(x + 78 * side, y - 22 * side, 21, '#c9b8f0', '#fff3c4');
            flower(x - 14 * side, y + 78 * side, 19, '#ffd3a8', '#fffaf5');
        }
        // foto bergelombang
        ctx.beginPath();
        for (let step = 0; step <= 360; step += 2) {
            const angle = (step * Math.PI) / 180;
            const radius = 186 + Math.cos(angle * 14) * 11;
            ctx.lineTo(352 + Math.cos(angle) * radius, 356 + Math.sin(angle) * radius);
        }
        ctx.fillStyle = '#ffc4c4';
        ctx.fill();
        tool.circle(352, 356, 158, '#ffffff');
        tool.roundPhoto(data.avatar, 352, 356, 148);
        tool.write(data.softTitle, 850, 214, 100, 'Fredoka', '#f08a94', { align: 'center', max: 560 });
        tool.write(data.name, 850, 322, 64, 'Fredoka', TEXT, { align: 'center', max: 560 });
        tool.write(data.sentence, 850, 388, 33, 'Fredoka', '#a88a8c', { align: 'center', max: 560 });
        tool.box(690, 436, 320, 60, 30, '#dcefd6');
        tool.write(data.count, 850, 467, 29, 'Fredoka', '#6d9465', { align: 'center', max: 290 });
        tool.write(data.date, 850, 546, 25, 'Fredoka', '#b59a9b', { align: 'center', max: 520 });
    },

    liquid(ctx, data, tool) {
        ctx.fillStyle = '#10182f';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // gumpalan cair berlapis
        const blob = (x, y, radius, phase, wobble) => {
            const points = [];
            for (let step = 0; step < 120; step++) {
                const angle = (step / 120) * Math.PI * 2;
                const size = radius * (1 + Math.sin(angle * 3 + phase) * wobble + Math.cos(angle * 2 - phase * 1.7) * wobble * 0.8);
                points.push([x + Math.cos(angle) * size, y + Math.sin(angle) * size]);
            }
            return points;
        };
        const layers = [['#1d3a7a', 1.32, 0.4], ['#2563c9', 1.16, 1.1], ['#23a6e0', 1.02, 1.9], ['#5fe0e6', 0.87, 2.7]];
        for (const [color, size, phase] of layers) tool.shape(blob(330, 360, 300 * size, phase, 0.075), color);
        for (const [color, size, phase] of layers) tool.shape(blob(1230, 60, 190 * size, phase + 2, 0.09), color);
        for (const [color, size, phase] of layers.slice(0, 3)) tool.shape(blob(960, 800, 200 * size, phase + 4, 0.1), color);
        // tetesan
        const drop = (x, y, radius, color) => {
            tool.circle(x, y, radius, color);
            ctx.beginPath();
            ctx.ellipse(x - radius * 0.32, y - radius * 0.4, radius * 0.28, radius * 0.16, -0.7, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fill();
        };
        drop(700, 96, 30, '#23a6e0');
        drop(770, 58, 15, '#5fe0e6');
        drop(690, 626, 22, '#2563c9');
        drop(742, 672, 12, '#5fe0e6');
        drop(1206, 560, 26, '#23a6e0');
        drop(1168, 610, 11, '#5fe0e6');
        // foto di tengah cairan
        const photoShape = blob(330, 360, 212, 3.3, 0.05);
        tool.shape(photoShape, '#ffffff', '#ffffff', 16);
        tool.clip(() => (ctx.beginPath(), photoShape.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), ctx.closePath()), () => tool.cover(data.avatar, 90, 120, 480, 480));
        ctx.lineCap = 'round';
        ctx.lineWidth = 15;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(330, 360, 258, Math.PI * 1.12, Math.PI * 1.32);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(330, 360, 258, Math.PI * 1.37, Math.PI * 1.39);
        ctx.stroke();
        // judul yang meleleh
        ctx.font = '106px GreetFredoka';
        tool.write(data.softTitle, 706, 240, 106, 'Fredoka', '#ffffff', { max: 520 });
        let dripIndex = 0;
        for (const [index, letter] of [...data.softTitle].entries()) {
            if (!/[lcoedb]/.test(letter)) continue;
            const x = 706 + ctx.measureText(data.softTitle.slice(0, index)).width + ctx.measureText(letter).width / 2;
            const length = [58, 30, 76, 40, 62][dripIndex++ % 5];
            tool.box(x - 6, 262, 12, length, 6, '#ffffff');
            tool.circle(x, 262 + length, 9, '#ffffff');
        }
        tool.write(data.name, 706, 396, 62, 'Fredoka', '#7df0f2', { max: 510 });
        tool.write(data.sentence, 706, 460, 32, 'Fredoka', '#d5e6ff', { max: 510 });
        tool.box(706, 504, 290, 60, 30, 'rgba(255, 255, 255, 0.14)', 'rgba(255, 255, 255, 0.6)', 2.5);
        tool.write(data.count, 851, 535, 28, 'Fredoka', '#ffffff', { align: 'center', max: 260 });
    },

    pixel(ctx, data, tool) {
        // digambar kecil lalu diperbesar tanpa penghalusan
        const small = createCanvas(320, 180);
        const pixel = small.getContext('2d');
        const rect = (x, y, width, height, color) => ((pixel.fillStyle = color), pixel.fillRect(x, y, width, height));
        ['#2b2f77', '#3c3f94', '#5a53ab', '#8c62b8', '#d57bb0', '#ffab8f'].forEach((color, index) => rect(0, index * 20, 320, 22, color));
        for (let index = 0; index < 34; index++) rect(Math.floor(tool.random() * 320), Math.floor(tool.random() * 60), 1, 1, '#ffffff');
        for (let y = -15; y <= 15; y++) {
            const half = Math.floor(Math.sqrt(225 - y * y));
            rect(262 - half, 58 + y, half * 2, 1, '#ffe9a8');
        }
        for (let x = 0; x < 320; x++) {
            rect(x, 98 + Math.floor(Math.abs(((x + 30) % 90) - 45) * 0.62), 1, 90, '#5b3f86');
            rect(x, 112 + Math.floor(Math.abs(((x + 74) % 64) - 32) * 0.5), 1, 90, '#432f6b');
        }
        rect(0, 128, 320, 52, '#3fa34d');
        rect(0, 128, 320, 3, '#7ddc6a');
        for (let x = 0; x < 320; x += 5) rect(x, 131, 2 + (x % 3), 2, '#7ddc6a');
        for (const x of [292, 14]) {
            rect(x + 5, 104, 5, 26, '#7a4a2b');
            rect(x - 4, 88, 23, 18, '#2f8540');
            rect(x, 82, 15, 8, '#2f8540');
            rect(x, 86, 9, 6, '#54b858');
        }
        const face = createCanvas(64, 64);
        const faceCtx = face.getContext('2d');
        const scale = Math.max(64 / data.avatar.width, 64 / data.avatar.height);
        faceCtx.drawImage(data.avatar, (64 - data.avatar.width * scale) / 2, (64 - data.avatar.height * scale) / 2, data.avatar.width * scale, data.avatar.height * scale);
        rect(126, 40, 68, 68, '#1b1433');
        rect(128, 42, 64, 64, '#ffe9a8');
        ctx.imageSmoothingEnabled = false;
        pixel.imageSmoothingEnabled = false;
        pixel.drawImage(face, 128, 42);
        ctx.drawImage(small, 0, 0, WIDTH, HEIGHT);
        ctx.imageSmoothingEnabled = true;
        const windowBox = (x, y, width, height) => {
            for (const [inset, color] of [[0, '#1b1433'], [8, '#ffffff'], [16, '#1b1433']]) {
                ctx.fillStyle = color;
                ctx.fillRect(x + inset + 8, y + inset, width - inset * 2 - 16, height - inset * 2);
                ctx.fillRect(x + inset, y + inset + 8, width - inset * 2, height - inset * 2 - 16);
            }
        };
        tool.write(data.title, 648, 92, 84, 'Pixel', '#1b1433', { align: 'center', max: 900 });
        tool.write(data.title, 640, 84, 84, 'Pixel', '#ffd23f', { align: 'center', max: 900 });
        windowBox(60, 468, 1160, 216);
        tool.write(data.name, 104, 528, 40, 'Pixel', '#ffd23f', { max: 1060 });
        tool.write(data.sentence, 104, 588, 27, 'Pixel', '#ffffff', { max: 1070 });
        tool.write(`${data.count} - ${data.shortDate}`, 104, 636, 21, 'Pixel', '#9ad7ff', { max: 1000 });
        tool.shape([[1156, 632], [1184, 632], [1170, 650]], '#ffffff');
        // bar status
        windowBox(60, 176, 380, 128);
        tool.write('LV 1', 90, 214, 22, 'Pixel', '#ffffff');
        tool.write('HP', 90, 258, 22, 'Pixel', '#ff6b8b');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(150, 244, 256, 26);
        ctx.fillStyle = '#e8455f';
        ctx.fillRect(154, 248, 248, 18);
    },

    koran(ctx, data, tool) {
        const INK = '#2a2520';
        ctx.fillStyle = '#efe6d2';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        for (let index = 0; index < 9000; index++) {
            ctx.fillStyle = tool.random() > 0.5 ? 'rgba(120, 95, 60, 0.10)' : 'rgba(255, 255, 255, 0.16)';
            ctx.fillRect(tool.random() * WIDTH, tool.random() * HEIGHT, 2, 2);
        }
        const rule = (y, height) => ((ctx.fillStyle = INK), ctx.fillRect(50, y, WIDTH - 100, height));
        tool.write('KABAR GRUP', WIDTH / 2, 74, 86, 'Playfair', INK, { align: 'center' });
        tool.write('EDISI KHUSUS', 54, 74, 21, 'Playfair', INK);
        tool.write('GRATIS', WIDTH - 54, 74, 21, 'Playfair', INK, { align: 'right' });
        rule(126, 5);
        rule(135, 2);
        tool.write(data.date, 54, 156, 21, 'Playfair', INK, { max: 560 });
        tool.write(data.count, WIDTH - 54, 156, 21, 'Playfair', INK, { align: 'right', max: 400 });
        rule(176, 2);
        // foto cetak titik
        const photo = createCanvas(400, 430);
        const photoCtx = photo.getContext('2d');
        photoCtx.fillStyle = '#d9ceb6';
        photoCtx.fillRect(0, 0, 400, 430);
        const scale = Math.max(400 / data.avatar.width, 430 / data.avatar.height);
        photoCtx.drawImage(data.avatar, (400 - data.avatar.width * scale) / 2, (430 - data.avatar.height * scale) / 2, data.avatar.width * scale, data.avatar.height * scale);
        const pixels = photoCtx.getImageData(0, 0, 400, 430).data;
        ctx.fillStyle = '#e4d9c1';
        ctx.fillRect(54, 204, 400, 430);
        ctx.fillStyle = INK;
        for (let y = 2; y < 430; y += 4)
            for (let x = 2 + ((y >> 2) % 2) * 2; x < 400; x += 4) {
                const index = (y * 400 + x) * 4;
                const dark = 1 - (pixels[index] * 0.3 + pixels[index + 1] * 0.59 + pixels[index + 2] * 0.11) / 255;
                ctx.beginPath();
                ctx.arc(54 + x, 204 + y, Math.sqrt(dark) * 2.7, 0, Math.PI * 2);
                ctx.fill();
            }
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.strokeRect(54, 204, 400, 430);
        tool.write(`Foto: ${data.name}`, 54, 660, 21, 'Playfair', INK, { max: 400 });
        tool.write(data.headline, 490, 246, 82, 'Playfair', INK, { max: 736 });
        tool.write(data.name, 490, 342, 88, 'Playfair', '#9c2f22', { max: 736 });
        ctx.fillStyle = INK;
        ctx.fillRect(490, 406, 736, 3);
        // tiga kolom tulisan
        const article = data.article.split(' ');
        ctx.font = '26px GreetPlayfair, GreetFallback, GreetJapanese';
        ctx.textAlign = 'left';
        ctx.fillStyle = INK;
        let word = 0;
        for (let column = 0; column < 2; column++) {
            for (let row = 0; row < 7 && word < article.length; row++) {
                let line = article[word++];
                while (word < article.length && ctx.measureText(`${line} ${article[word]}`).width <= 345) line += ` ${article[word++]}`;
                ctx.fillText(line, 490 + column * 384, 436 + row * 36);
            }
        }
        ctx.fillRect(850, 424, 1.5, 250);
    },

    tiket(ctx, data, tool) {
        const NAVY = '#173a5e';
        ctx.fillStyle = '#f2a541';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // peta garis lintang
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 3;
        for (let radius = 80; radius < 1100; radius += 62) ctx.beginPath(), ctx.arc(1180, 40, radius, 0, Math.PI * 2), ctx.stroke();
        const ticket = () => {
            ctx.beginPath();
            ctx.moveTo(92, 120);
            ctx.lineTo(862, 120);
            ctx.arc(890, 120, 28, Math.PI, 0, true);
            ctx.lineTo(1188, 120);
            ctx.arcTo(1212, 120, 1212, 144, 24);
            ctx.lineTo(1212, 576);
            ctx.arcTo(1212, 600, 1188, 600, 24);
            ctx.lineTo(918, 600);
            ctx.arc(890, 600, 28, 0, Math.PI, true);
            ctx.lineTo(92, 600);
            ctx.arcTo(68, 600, 68, 576, 24);
            ctx.lineTo(68, 144);
            ctx.arcTo(68, 120, 92, 120, 24);
            ctx.closePath();
        };
        ctx.save();
        ctx.translate(10, 14);
        ticket();
        ctx.fillStyle = '#c97c1e';
        ctx.fill();
        ctx.restore();
        ticket();
        ctx.fillStyle = '#fffdf7';
        ctx.fill();
        tool.clip(ticket, () => ((ctx.fillStyle = NAVY), ctx.fillRect(60, 110, 1160, 104)));
        ctx.setLineDash([4, 15]);
        ctx.lineCap = 'round';
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#c9c1ae';
        ctx.beginPath();
        ctx.moveTo(890, 232);
        ctx.lineTo(890, 566);
        ctx.stroke();
        ctx.setLineDash([]);
        tool.write(data.title, 112, 168, 62, 'Archivo', '#ffffff', { max: 480 });
        tool.write(data.kind === 'welcome' ? 'TIKET MASUK' : 'TIKET KELUAR', 846, 168, 28, 'Archivo', '#f2a541', { align: 'right' });
        tool.write('NO. ANGGOTA', 1064, 168, 24, 'Archivo', '#ffffff', { align: 'center' });
        tool.box(112, 250, 270, 310, 18, '#e8eef3');
        tool.clip(() => tool.roundPath(112, 250, 270, 310, 18), () => tool.cover(data.avatar, 112, 250, 270, 310));
        const field = (label, value, x, y, size, max) => {
            tool.write(label, x, y, 19, 'Archivo', '#93a3b1');
            tool.write(value, x, y + 24 + size * 0.42, size, 'Archivo', NAVY, { max });
        };
        field('PENUMPANG', data.name, 418, 264, 46, 440);
        field(data.kind === 'welcome' ? 'TUJUAN' : 'BERANGKAT DARI', data.group, 418, 362, 36, 440);
        field('TANGGAL', data.shortDate, 418, 456, 29, 250);
        field('JAM', data.clock, 700, 456, 29, 150);
        field('KELAS', 'BEBAS NGOBROL', 418, 528, 25, 270);
        tool.write(`#${data.member}`, 1064, 294, 96, 'Archivo', '#e2572b', { align: 'center', max: 260 });
        tool.write(data.kind === 'welcome' ? 'SELAMAT DATANG' : 'SAMPAI JUMPA', 1064, 372, 23, 'Archivo', NAVY, { align: 'center' });
        tool.barcode(944, 420, 240, 120, NAVY);
        tool.write('SIMPAN TIKET INI', 1064, 564, 17, 'Mono', '#93a3b1', { align: 'center' });
    },

    polaroid(ctx, data, tool) {
        ctx.fillStyle = '#b98b5e';
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        // papan gabus
        for (let index = 0; index < 7000; index++) {
            ctx.fillStyle = ['rgba(90, 58, 30, 0.28)', 'rgba(232, 196, 150, 0.35)', 'rgba(140, 96, 56, 0.4)'][Math.floor(tool.random() * 3)];
            ctx.beginPath();
            ctx.ellipse(tool.random() * WIDTH, tool.random() * HEIGHT, 1.5 + tool.random() * 4, 1 + tool.random() * 2, tool.random() * 3, 0, Math.PI * 2);
            ctx.fill();
        }
        const shadow = draw => {
            ctx.save();
            ctx.shadowColor = 'rgba(50, 28, 10, 0.45)';
            ctx.shadowBlur = 22;
            ctx.shadowOffsetX = 6;
            ctx.shadowOffsetY = 12;
            draw();
            ctx.restore();
        };
        const pin = (x, y, color) => {
            shadow(() => tool.circle(x, y, 17, color));
            tool.circle(x - 5, y - 6, 5, 'rgba(255, 255, 255, 0.75)');
        };
        // kertas catatan
        tool.turn(850, 366, 0.025, () => {
            shadow(() => ((ctx.fillStyle = '#fff8dc'), ctx.fillRect(-350, -262, 700, 524)));
            ctx.fillStyle = '#c9dcec';
            for (let y = -170; y < 250; y += 58) ctx.fillRect(-350, y, 700, 2.5);
            ctx.fillStyle = '#eea9a4';
            ctx.fillRect(-268, -262, 3, 524);
            tool.write(data.softTitle, 40, -192, 124, 'Caveat', '#d5483f', { align: 'center', max: 560 });
            tool.write(data.name, -240, -78, 84, 'Caveat', '#2c3e63', { max: 560 });
            tool.write(data.sentence, -240, -14, 48, 'Caveat', '#4a5877', { max: 560 });
            tool.write(data.count, -240, 44, 48, 'Caveat', '#4a5877', { max: 560 });
            tool.write(data.wish, -240, 102, 48, 'Caveat', '#4a5877', { max: 560 });
            tool.write(data.shortDate, 310, 206, 44, 'Caveat', '#d5483f', { align: 'right' });
        });
        pin(842, 112, '#2f8fd0');
        // foto polaroid
        tool.turn(306, 366, -0.07, () => {
            shadow(() => ((ctx.fillStyle = '#ffffff'), ctx.fillRect(-206, -254, 412, 508)));
            ctx.fillStyle = '#d8e6ea';
            ctx.fillRect(-178, -226, 356, 372);
            tool.clip(() => (ctx.beginPath(), ctx.rect(-178, -226, 356, 372)), () => tool.cover(data.avatar, -178, -226, 356, 372));
            tool.write(data.name, 0, 200, 56, 'Caveat', '#33333d', { align: 'center', max: 350 });
        });
        tool.turn(290, 116, -0.12, () => ((ctx.fillStyle = 'rgba(247, 214, 120, 0.85)'), ctx.fillRect(-82, -21, 164, 42)));
    },

    ombak(ctx, data, tool) {
        const NAVY = '#16355b';
        const CREAM = '#f4e8cf';
        ctx.fillStyle = CREAM;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        tool.circle(338, 322, 262, '#d8402f');
        // awan garis
        const cloud = (x, y, width) => [[0, 1], [22, 0.72], [44, 0.86]].forEach(([shift, size], index) => tool.box(x + index * 34, y + shift, width * size, 15, 7.5, '#e0cda5'));
        cloud(760, 74, 330);
        cloud(26, 84, 150);
        // ombak sisik
        const scale = (x, y, radius) => {
            [[1, NAVY], [0.86, CREAM], [0.72, '#2f6c9f'], [0.5, CREAM], [0.36, NAVY]].forEach(([size, color]) => tool.circle(x, y, radius * size, color));
        };
        const wave = (base, radius, bend) => {
            for (let row = 0; row < 6; row++)
                for (let x = -radius; x < WIDTH + radius; x += radius * 2) {
                    const px = x + (row % 2) * radius;
                    scale(px, base + row * radius * 0.52 + Math.sin(px / 210) * bend, radius);
                }
        };
        tool.circle(338, 322, 200, CREAM);
        tool.roundPhoto(data.avatar, 338, 322, 184);
        tool.circle(338, 322, 192, null, NAVY, 9);
        wave(618, 52, 16);
        tool.write(data.title, 668, 226, 118, 'Dela', NAVY, { max: 556 });
        tool.box(668, 304, 96, 11, 5, '#d8402f');
        tool.write(data.name, 668, 366, 62, 'Dela', '#d8402f', { max: 556 });
        tool.write(data.sentence, 668, 430, 32, 'Archivo', NAVY, { max: 556 });
        tool.write(`${data.count}  /  ${data.shortDate}`, 668, 480, 26, 'Archivo', '#5c6f86', { max: 556 });
        // cap merah
        tool.turn(1186, 88, 0.06, () => {
            tool.box(-34, -52, 68, 104, 8, '#d8402f');
            tool.write(data.stampJapanese[0], 0, -24, 44, 'Japanese', CREAM, { align: 'center' });
            tool.write(data.stampJapanese[1], 0, 25, 44, 'Japanese', CREAM, { align: 'center' });
        });
    }
};

// foto profil kosong untuk anggota tanpa foto
function blankAvatar() {
    const canvas = createCanvas(600, 600);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#a9b7be';
    ctx.fillRect(0, 0, 600, 600);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(300, 232, 104, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(300, 560, 200, 188, 0, 0, Math.PI * 2);
    ctx.fill();
    return canvas;
}

// alamat jaringan lokal ditolak, biar link foto nggak bisa dipakai ngintip server
async function isPrivateHost(hostName) {
    const { address } = await require('dns').promises.lookup(hostName.replace(/^\[|\]$/g, ''));
    return /^(0|10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01])|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\.|^(::|f[cde])/i.test(address);
}

const MAXIMUM_PHOTO_BYTES = 8 * 1024 * 1024;
async function readPhoto(photoLink) {
    let photoUrl = new URL(photoLink);
    for (let step = 0; step < 4; step++) {
        if (!/^https?:$/.test(photoUrl.protocol) || (await isPrivateHost(photoUrl.hostname))) throw new Error('Link foto ditolak');
        const photoResponse = await fetch(photoUrl, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
        if (photoResponse.status >= 300 && photoResponse.status < 400) {
            photoUrl = new URL(photoResponse.headers.get('location'), photoUrl);
            continue;
        }
        const contentType = photoResponse.headers.get('content-type') || '';
        if (!photoResponse.ok || /svg|html|json/i.test(contentType) || Number(photoResponse.headers.get('content-length')) > MAXIMUM_PHOTO_BYTES) throw new Error('Foto nggak kebaca');
        const photoBuffer = Buffer.from(await photoResponse.arrayBuffer());
        if (photoBuffer.length > MAXIMUM_PHOTO_BYTES) throw new Error('Foto kegedean');
        return loadImage(photoBuffer);
    }
    throw new Error('Link foto kebanyakan dialihkan');
}

const cleanText = (value, maximum) => [...String(value || '').normalize('NFKC').replace(/\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u200d\ufe0f]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, maximum).join('');

// kind: 'welcome' / 'goodbye'. Tanpa foto (atau fotonya gagal dibuka) = foto profil kosong. Hasil: buffer JPG.
async function drawGreetingCard(style, { kind, name, group, member, avatar }) {
    const canvas = createCanvas(WIDTH, HEIGHT);
    const ctx = canvas.getContext('2d');
    ctx.lineJoin = 'round';
    const now = new Date();
    const formatDate = options => now.toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', ...options });
    const welcome = kind === 'welcome';
    name = cleanText(name, 60) || 'Member';
    group = cleanText(group, 80) || 'Grup';
    member = String(member || '').replace(/\D/g, '').slice(0, 6) || '1';
    const data = {
        kind,
        name,
        group,
        member,
        avatar: avatar ? await readPhoto(avatar).catch(() => blankAvatar()) : blankAvatar(),
        title: welcome ? 'WELCOME' : 'GOODBYE',
        softTitle: welcome ? 'Welcome!' : 'Goodbye!',
        titleJapanese: welcome ? 'ようこそ' : 'さようなら',
        soundJapanese: welcome ? 'ドーン' : 'バイバイ',
        stampJapanese: welcome ? '歓迎' : '再会',
        headline: welcome ? 'Anggota Baru Tiba:' : 'Pamit dari Grup:',
        sentence: welcome ? `Selamat datang di ${group}` : `Sampai jumpa dari ${group}`,
        wish: welcome ? 'Semoga betah ya, jangan sungkan!' : 'Terima kasih sudah mampir!',
        count: welcome ? `Anggota ke-${member}` : `Sisa ${member} anggota`,
        date: formatDate({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        shortDate: formatDate({ day: 'numeric', month: 'short', year: 'numeric' }),
        clock: now.toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }),
        article: welcome
            ? `${name} resmi bergabung dengan ${group} hari ini. Kedatangannya disambut hangat oleh seluruh anggota. Kini grup dihuni ${member} orang. Pengurus mengimbau anggota baru membaca aturan grup, memperkenalkan diri, lalu ikut meramaikan obrolan. Semoga betah dan banyak teman.`
            : `${name} hari ini meninggalkan ${group}. Kepergiannya dilepas oleh seluruh anggota. Kini grup dihuni ${member} orang. Pengurus mengucapkan terima kasih atas kebersamaan selama ini dan berharap bisa berjumpa lagi di lain kesempatan. Sampai jumpa.`
    };
    styles[style](ctx, data, createTools(ctx));
    return canvas.toBuffer('image/jpeg', 93);
}

module.exports = { drawGreetingCard, readPhoto, styleNames: Object.keys(styles) };
