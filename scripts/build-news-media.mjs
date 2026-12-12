// Converts the news photos supplied by the organization (the "KD- Veb sayt informasiya"
// folder, Word files Xeber 1-13, extracted to assets-source/xeberler/xNN) into web JPEGs.
// Re-run: node scripts/build-news-media.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'assets-source/xeberler';
const OUT = 'public/media/xeberler';
mkdirSync(OUT, { recursive: true });

const jobs = [
  ['x01/image1.jpeg', 'nurullayev-videokonfrans.jpg'],
  ['x02/image1.jpeg', 'rus-evi-qrup.jpg'],
  ['x02/image2.jpeg', 'rus-evi-surdotercume.jpg'],
  ['x03/image2.png', 'karate-sertifikat.jpg'],
  ['x04/image1.jpeg', 'telegram-bot-konfrans.jpg'],
  ['x05/image1.png', 'modelyer-dizayner-telim.jpg'],
  ['x06/image1.jpeg', 'deflimpiya-memorandum.jpg'],
  ['x08/image1.png', 'pema-muqavile.jpg'],
  ['x09/image1.jpeg', 'jestdili-teqdimat-cixis.jpg'],
  ['x09/image2.jpeg', 'jestdili-teqdimat-zal.jpg'],
  ['x10/image1.jpeg', 'jestdili-2024-mukafat.jpg'],
  ['x10/image2.jpeg', 'jestdili-2024-sertifikat.jpg'],
  ['x10/image3.jpeg', 'jestdili-2024-cixis.jpg'],
  ['x11/image1.jpeg', 'monitorinq-onlayn-gorus.jpg'],
  ['x12/image1.jpeg', 'telim-mektebi-motorcu.jpg'],
  ['x13/image1.jpeg', 'telim-mektebi-metbex.jpg'],
  ['x13/image2.jpeg', 'telim-mektebi-tort.jpg'],
  ['x13/image3.jpeg', 'telim-mektebi-qrup.jpg'],
];

for (const [src, out] of jobs) {
  const info = await sharp(`${SRC}/${src}`)
    .flatten({ background: '#ffffff' })
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${out}`);
  console.log(out, info.width, info.height, Math.round(info.size / 1024) + 'KB');
}
