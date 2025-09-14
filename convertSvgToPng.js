const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function convertSvgToPng() {
  // Convert icon.svg to icon.png
  const iconSvgPath = path.join(__dirname, 'assets', 'icon.svg');
  const iconPngPath = path.join(__dirname, 'assets', 'icon.png');
  const iconSvg = fs.readFileSync(iconSvgPath);
  
  await sharp(iconSvg)
    .resize(1024, 1024)
    .png()
    .toFile(iconPngPath);
  
  console.log('Icon converted successfully!');
  
  // Convert splash.svg to splash.png
  const splashSvgPath = path.join(__dirname, 'assets', 'splash.svg');
  const splashPngPath = path.join(__dirname, 'assets', 'splash.png');
  const splashSvg = fs.readFileSync(splashSvgPath);
  
  await sharp(splashSvg)
    .resize(1242, 2436)
    .png()
    .toFile(splashPngPath);
  
  console.log('Splash screen converted successfully!');
  
  // Create adaptive icon
  const adaptiveIconPath = path.join(__dirname, 'assets', 'adaptive-icon.png');
  
  await sharp(iconSvg)
    .resize(1024, 1024)
    .png()
    .toFile(adaptiveIconPath);
  
  console.log('Adaptive icon created successfully!');
  
  // Create favicon
  const faviconPath = path.join(__dirname, 'assets', 'favicon.png');
  
  await sharp(iconSvg)
    .resize(48, 48)
    .png()
    .toFile(faviconPath);
  
  console.log('Favicon created successfully!');
}

convertSvgToPng().catch(err => console.error('Error converting SVG to PNG:', err));