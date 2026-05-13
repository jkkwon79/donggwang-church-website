import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagesDir = path.join(__dirname, 'public/images');
const images = ['community.jpg', 'worship.jpg'];

async function optimizeImages() {
  console.log('Starting image optimization...\n');

  for (const image of images) {
    const imagePath = path.join(imagesDir, image);
    const backupPath = imagePath + '.backup';
    
    // Create backup
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(imagePath, backupPath);
    }

    // Get original file size
    const originalSize = fs.statSync(imagePath).size;
    console.log(`Processing: ${image}`);
    console.log(`Original size: ${(originalSize / 1024).toFixed(2)} KB`);

    // Optimize the image with quality 65
    await sharp(backupPath)
      .jpeg({ quality: 65, progressive: true })
      .toFile(imagePath);

    // Get optimized file size
    const optimizedSize = fs.statSync(imagePath).size;
    const savings = originalSize - optimizedSize;
    const savingsPercent = ((savings / originalSize) * 100).toFixed(1);

    console.log(`Optimized size: ${(optimizedSize / 1024).toFixed(2)} KB`);
    console.log(`Savings: ${(savings / 1024).toFixed(2)} KB (${savingsPercent}%)\n`);
  }
}

optimizeImages().catch(console.error);
