import { Jimp } from 'jimp';
import fs from 'fs';
import path from 'path';

const PUBLIC_DIR = 'public/assets/images/experience';

async function compressImage(filePath) {
  try {
    const stats = fs.statSync(filePath);
    const sizeInMB = stats.size / (1024 * 1024);
    
    // Only compress files larger than 0.5MB
    if (sizeInMB < 0.5) {
      console.log(`Skipping ${path.basename(filePath)} (${sizeInMB.toFixed(2)} MB is already small)`);
      return;
    }
    
    console.log(`Compressing ${path.basename(filePath)} (${sizeInMB.toFixed(2)} MB)...`);
    
    const image = await Jimp.read(filePath);
    
    const width = image.width;
    const height = image.height;
    
    if (width > 1000) {
      const scale = 1000 / width;
      const newWidth = 1000;
      const newHeight = Math.round(height * scale);
      image.resize({ w: newWidth, h: newHeight });
      console.log(`  Resized from ${width}x${height} to ${newWidth}x${newHeight}`);
    }
    
    await image.write(filePath);
    
    const newStats = fs.statSync(filePath);
    const newSizeInMB = newStats.size / (1024 * 1024);
    console.log(`  Saved! New size: ${newSizeInMB.toFixed(2)} MB (Reduced by ${((1 - newSizeInMB / sizeInMB) * 100).toFixed(0)}%)`);
  } catch (err) {
    console.error(`  Error compressing ${filePath}:`, err);
  }
}

async function main() {
  if (!fs.existsSync(PUBLIC_DIR)) {
    console.log(`Directory does not exist: ${PUBLIC_DIR}`);
    return;
  }
  
  console.log(`Processing directory: ${PUBLIC_DIR}`);
  const files = fs.readdirSync(PUBLIC_DIR);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
      await compressImage(path.join(PUBLIC_DIR, file));
    }
  }
  console.log('All images processed!');
}

main().catch(err => {
  console.error('Execution error:', err);
});
