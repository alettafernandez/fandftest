import * as JimpPkg from 'jimp';
import path from 'path';

const Jimp = JimpPkg.Jimp || JimpPkg.default || JimpPkg;

async function removeBg(relPath) {
  const imagePath = path.resolve(relPath);
  console.log('\nLoading image from:', imagePath);

  const image = await Jimp.read(imagePath);
  const width = image.bitmap.width;
  const height = image.bitmap.height;
  console.log(`Image dimensions: ${width}x${height}`);

  const targetColor = image.getPixelColor(0, 0);
  const targetR = (targetColor >> 24) & 0xff;
  const targetG = (targetColor >> 16) & 0xff;
  const targetB = (targetColor >> 8)  & 0xff;
  console.log(`Target background color detected: R=${targetR}, G=${targetG}, B=${targetB}`);

  let transparentCount = 0;
  const threshold  = 65;
  const fadeRange  = 30;

  image.scan(0, 0, width, height, function (x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];

    const dist = Math.sqrt(
      Math.pow(r - targetR, 2) +
      Math.pow(g - targetG, 2) +
      Math.pow(b - targetB, 2)
    );

    if (dist < threshold) {
      this.bitmap.data[idx + 3] = 0;
      transparentCount++;
    } else if (dist < threshold + fadeRange) {
      const fraction = (dist - threshold) / fadeRange;
      this.bitmap.data[idx + 3] = Math.round(this.bitmap.data[idx + 3] * fraction);
      transparentCount++;
    }
  });

  console.log(`Made background transparent. Modified/faded ${transparentCount} pixels.`);
  await image.write(imagePath);
  console.log('Saved:', imagePath);
}

async function main() {
  const targets = [
    'public/images/marmoset-3d.png',
  ];
  for (const t of targets) await removeBg(t);
  console.log('\nAll done!');
}

main().catch((err) => { console.error(err); process.exit(1); });

