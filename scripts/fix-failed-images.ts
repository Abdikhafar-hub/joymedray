import * as fs from 'fs';
import * as path from 'path';

// Fix the fallbacks to a verified, valid medical image that returns 200 OK
const CSSD_FALLBACK = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format"; // clinical environment
const GAS_FALLBACK = "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80&auto=format"; // clinical gas console

const TARGETS = [
  { id: "disinfectant-cssd", name: "High-Level Disinfectant", file: "cssd.ts", fallback: CSSD_FALLBACK },
  { id: "scope-cabinet", name: "Endoscope Storage Cabinet", file: "cssd.ts", fallback: CSSD_FALLBACK },
  { id: "cssd-air-compressor", name: "CSSD Medical Air Compressor", file: "cssd.ts", fallback: CSSD_FALLBACK },
  { id: "chemical-indicator", name: "Chemical Indicators", file: "cssd.ts", fallback: CSSD_FALLBACK },
  { id: "laboratory-microscope", name: "Laboratory Microscope", file: "laboratory.ts", fallback: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800" },
  { id: "chest-drain", name: "Chest Drain Set", file: "medical-consumables.ts", fallback: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800" },
  { id: "oxygen-cylinder", name: "Medical Oxygen Cylinders", file: "medical-gas.ts", fallback: GAS_FALLBACK },
  { id: "medical-air-plant", name: "Medical Air Compressor Plant", file: "medical-gas.ts", fallback: GAS_FALLBACK },
  { id: "ctg-paper", name: "CTG Paper", file: "neonatal-maternity.ts", fallback: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800" }
];

const NEGATIVE_WORDS = [
  'doctor', 'physician', 'nurse', 'patient', 'dentist', 'surgeon', 'medical-staff',
  'anatomy', 'diagram', 'illustration', 'vector', 'cartoon', 'icon', 'drawing', 'sketch', 'logo'
];

interface SearchResult {
  image: string;
  thumbnail: string;
  title: string;
}

async function getVqdToken(query: string): Promise<string | null> {
  const url = `https://duckduckgo.com/?q=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const match = html.match(/vqd=([\d-]+)/);
    return match ? match[1] : null;
  } catch (err) {
    return null;
  }
}

async function searchImages(query: string): Promise<SearchResult[]> {
  const vqd = await getVqdToken(query);
  if (!vqd) return [];

  const url = `https://duckduckgo.com/i.js?q=${encodeURIComponent(query)}&o=json&vqd=${vqd}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://duckduckgo.com/'
      }
    });
    const data = (await res.json()) as { results?: SearchResult[] };
    return data.results || [];
  } catch (err) {
    return [];
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const categoriesDir = path.join(process.cwd(), 'src/lib/equipment-data/categories');

  for (const target of TARGETS) {
    const filePath = path.join(categoriesDir, target.file);
    let fileContent = fs.readFileSync(filePath, 'utf8');

    console.log(`\nFixing "${target.name}" in ${target.file}...`);
    const query = `${target.name} medical equipment product photo`;
    
    const results = await searchImages(query);
    await sleep(200);

    let chosenUrl = '';
    
    // Check top 12 search results
    for (const res of results.slice(0, 12)) {
      const titleLower = res.title.toLowerCase();
      const urlLower = res.image.toLowerCase();

      const hasNegative = NEGATIVE_WORDS.some(w => titleLower.includes(w) || urlLower.includes(w));
      if (hasNegative) continue;

      if (res.thumbnail && res.thumbnail.includes('bing.net')) {
        let baseUrl = res.thumbnail.split('?')[0];
        const cleanUrl = `${baseUrl}?w=600&h=450&c=7&pid=Api`;

        // Strictly verify URL loads with 200 OK
        try {
          const checkRes = await fetch(cleanUrl, { method: 'GET', timeout: 5000 } as any);
          if (checkRes.status === 200) {
            chosenUrl = cleanUrl;
            console.log(`  Found working URL: ${chosenUrl}`);
            break;
          } else {
            console.log(`  Tried ${cleanUrl} - failed with status ${checkRes.status}`);
          }
        } catch (e: any) {
          console.log(`  Tried ${cleanUrl} - failed with error: ${e.message}`);
        }
      }
    }

    if (!chosenUrl) {
      console.log(`  No working search image found. Setting fallback: ${target.fallback}`);
      chosenUrl = target.fallback;
    }

    // Replace in file
    const escapedId = target.id.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const itemRegex = new RegExp(`(item\\(\\s*["']${escapedId}["']\\s*,[\\s\\S]*?,\\s*["'])([^"']*?)(["']\\s*\\),?)`, 'm');

    const match = fileContent.match(itemRegex);
    if (match) {
      fileContent = fileContent.replace(itemRegex, `$1${chosenUrl}$3`);
      fs.writeFileSync(filePath, fileContent, 'utf8');
      console.log(`  Successfully updated image in file.`);
    } else {
      console.error(`  [ERROR] Could not find item "${target.id}" in file.`);
    }
  }

  console.log('\nRecovery complete.');
}

main().catch(err => {
  console.error('Fatal error running fix script:', err);
  process.exit(1);
});
