import * as fs from 'fs';
import * as path from 'path';

// Predefined high-quality fallbacks from Unsplash (verified medical equipment/clinical shots)
const CATEGORY_FALLBACKS: Record<string, string> = {
  "diagnostic-imaging": "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80&auto=format",
  "cardiology": "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80&auto=format",
  "operating-theatre": "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80&auto=format",
  "laboratory": "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&q=80&auto=format",
  "icu-critical-care": "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80&auto=format",
  "dialysis": "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80&auto=format",
  "neonatal-maternity": "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80&auto=format",
  "dental": "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80&auto=format",
  "ophthalmology": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format",
  "rehabilitation": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format",
  "hospital-furniture": "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80&auto=format",
  "medical-consumables": "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80&auto=format",
  "cssd": "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&q=80&auto=format",
  "medical-gas": "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&q=80&auto=format",
  "healthcare-it": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80&auto=format",
};

// Words that indicate an image is likely showing people, diagrams, or placeholder graphics rather than the equipment itself
const NEGATIVE_WORDS = [
  'doctor', 'physician', 'nurse', 'patient', 'dentist', 'surgeon', 'medical-staff', 'clinic-staff',
  'anatomy', 'diagram', 'illustration', 'vector', 'cartoon', 'icon', 'drawing', 'sketch', 'logo',
  'placeholder', 'generic', 'heart-rate-line'
];

interface SearchResult {
  image: string;
  thumbnail: string;
  title: string;
}

// Function to fetch the DuckDuckGo vqd token for a query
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
    console.error(`Error fetching vqd for query "${query}":`, err);
    return null;
  }
}

// Function to fetch image search results from DuckDuckGo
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
    console.error(`Error searching images for query "${query}":`, err);
    return [];
  }
}

// Helper delay function
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const categoriesDir = path.join(process.cwd(), 'src/lib/equipment-data/categories');
  const files = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.ts'));

  console.log(`Found ${files.length} category files to process...`);

  // To prevent duplicates and keep tracking of images
  const usedUrls = new Set<string>();

  for (const file of files) {
    const filePath = path.join(categoriesDir, file);
    const slug = file.replace('.ts', '');
    const fallbackUrl = CATEGORY_FALLBACKS[slug] || 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800';

    console.log(`\n=========================================`);
    console.log(`Processing file: ${file} (fallback: ${fallbackUrl})`);
    console.log(`=========================================`);

    let fileContent = fs.readFileSync(filePath, 'utf8');

    // Import the category data to get item IDs and names
    // Using tsx dynamic import with absolute path
    const modulePath = path.join(categoriesDir, file);
    const module = await import(modulePath);
    const categoryName = Object.keys(module)[0];
    const category = module[categoryName];

    if (!category || !category.items) {
      console.warn(`Could not load category items from ${file}`);
      continue;
    }

    const items = category.items;
    console.log(`Found ${items.length} items in ${file}.`);

    let updatedCount = 0;

    for (const item of items) {
      const query = `${item.name} medical equipment product photo`;
      console.log(`Searching for "${item.name}"...`);

      let chosenUrl = '';
      let attempts = 0;
      
      while (attempts < 2 && !chosenUrl) {
        attempts++;
        const results = await searchImages(query);
        await sleep(150); // Be polite to the API

        for (const res of results) {
          const titleLower = res.title.toLowerCase();
          const urlLower = res.image.toLowerCase();

          // Skip if title or URL contains negative words (people, cartoons, placeholders)
          const hasNegative = NEGATIVE_WORDS.some(w => titleLower.includes(w) || urlLower.includes(w));
          if (hasNegative) continue;

          // Resolve thumbnail or image URL.
          // Using Bing CDN's OIP thumbnail URL with dimensions 600x450 is extremely robust,
          // because it never blocks hotlinking, loads fast, and is always online.
          if (res.thumbnail && res.thumbnail.includes('bing.net')) {
            // Remove existing w and h params, then append high-resolution params
            let baseUrl = res.thumbnail.split('?')[0];
            const cleanUrl = `${baseUrl}?w=600&h=450&c=7&pid=Api`;
            
            if (!usedUrls.has(cleanUrl)) {
              // Quick check if image resolves (HEAD request)
              try {
                const headRes = await fetch(cleanUrl, { method: 'HEAD', timeout: 5000 } as any);
                if (headRes.status === 200) {
                  chosenUrl = cleanUrl;
                  usedUrls.add(cleanUrl);
                  break;
                }
              } catch (e) {
                // Ignore and try next
              }
            }
          }
        }

        if (!chosenUrl && attempts === 1) {
          // Retry with a slightly broader query
          console.log(`  No image found for "${item.name}" on first attempt. Retrying with generic query...`);
          await sleep(200);
        }
      }

      if (!chosenUrl) {
        console.log(`  => Using fallback for "${item.name}"`);
        chosenUrl = fallbackUrl;
      } else {
        console.log(`  => Found image: ${chosenUrl}`);
      }

      // Regex to find the item in the file content and replace its image URL.
      // Line format: item("id", "Name", ..., "https://images.unsplash.com/photo-...")
      // We look for item("id", and update the last string parameter.
      const escapedId = item.id.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const itemRegex = new RegExp(`(item\\(\\s*["']${escapedId}["']\\s*,[\\s\\S]*?,\\s*["'])([^"']*?)(["']\\s*\\),?)`, 'm');

      const match = fileContent.match(itemRegex);
      if (match) {
        fileContent = fileContent.replace(itemRegex, `$1${chosenUrl}$3`);
        updatedCount++;
      } else {
        console.warn(`  Could not find line for item "${item.id}" in file ${file}`);
      }
    }

    fs.writeFileSync(filePath, fileContent, 'utf8');
    console.log(`Saved ${file} with ${updatedCount} updated image URLs.`);
  }

  console.log('\nAll categories updated successfully!');
}

main().catch(err => {
  console.error('Fatal error running image update script:', err);
  process.exit(1);
});
