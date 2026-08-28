import { Jimp } from 'jimp';
import fs from 'fs';
import path from 'path';

const VISIT_DIR = 'public/assets/images/visit';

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

async function processDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) {
    console.log(`Directory does not exist: ${dirPath}`);
    return;
  }
  
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
        await compressImage(fullPath);
      }
    }
  }
}

async function main() {
  console.log(`Recursively processing: ${VISIT_DIR}`);
  await processDirectory(VISIT_DIR);
  console.log('All visit page images processed!');
}

main().catch(err => {
  console.error('Execution error:', err);
});
