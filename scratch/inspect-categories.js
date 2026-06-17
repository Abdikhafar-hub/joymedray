import fs from 'fs';
import path from 'path';

const dir = '/home/abdikhafar/Downloads/health-infrastructure-hub/src/lib/equipment-data/categories';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (!file.endsWith('.ts')) return;
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  const matches = [];
  const regex = /item\(\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    matches.push(match[1]);
  }
  
  console.log(`${file}: ${matches.length} items found.`);
});
