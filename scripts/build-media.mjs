// Crops the organization's Instagram images (saved with the user's approval, 2026-12-12)
// out of their branded post frames and writes them to public/media.
// Source posts are listed in src/content/media.ts. Re-run: npm run media
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'assets-source/instagram';
const OUT = 'public/media';
mkdirSync(OUT, { recursive: true });

// Festival carousel frames are 1254x1254; the photo sits inside a rounded panel.
const festPanel = { left: 96, top: 252, width: 1074, height: 732 };

const jobs = [
  ['fest-02.jpg', 'festival-ansambl.jpg', festPanel],
  ['fest-03.jpg', 'festival-reqs-mavi.jpg', festPanel],
  ['fest-05.jpg', 'festival-alqis.jpg', festPanel],
  ['fest-06.jpg', 'festival-reqs.jpg', festPanel],
  ['fest-07.jpg', 'festival-truppa.jpg', festPanel],
  ['fest-08.jpg', 'festival-sehne.jpg', festPanel],
  ['itv.jpg', 'itv-musahibe.jpg', null],
  ['deflympic.jpg', 'dost-tv-idman.jpg', null],
  ['azertag.jpg', 'azertag-musahibe.jpg', { left: 17, top: 107, width: 298, height: 202 }],
  ['reel-jestdili3.jpg', 'jestdili-nar-loqolar.jpg', { left: 0, top: 170, width: 360, height: 300 }],
];

for (const [src, out, crop] of jobs) {
  let img = sharp(`${SRC}/${src}`);
  if (crop) img = img.extract(crop);
  const info = await img.jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/${out}`);
  console.log(out, `${info.width}x${info.height}`);
}

await sharp(`${SRC}/logo-150.jpg`).png().toFile('public/brand/karlara-destek-logo-ig.png');
console.log('logo ok');
