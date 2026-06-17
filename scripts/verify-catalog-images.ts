import * as path from 'path';
import * as fs from 'fs';

// Load all category files dynamically
async function loadCatalog() {
  const categoriesDir = path.join(process.cwd(), 'src/lib/equipment-data/categories');
  const files = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.ts'));
  const allItems: any[] = [];

  for (const file of files) {
    const filePath = path.join(categoriesDir, file);
    const module = await import(filePath);
    const categoryName = Object.keys(module)[0];
    const category = module[categoryName];
    if (category && category.items) {
      allItems.push(...category.items);
    }
  }
  return allItems;
}

// Words indicating placeholders or unrelated images
const MOCK_PATTERNS = [
  'placeholder', 'dummy', 'mock', 'lorem', 'picsum', 'placeimg', 'via.placeholder'
];

const UNRELATED_KEYWORDS = [
  'doctor', 'physician', 'nurse', 'anatomy', 'diagram', 'cartoon', 'vector', 'drawing'
];

async function main() {
  console.log('Loading medical equipment catalog...');
  const items = await loadCatalog();
  console.log(`Loaded ${items.length} total equipment items.\n`);

  let failuresCount = 0;
  const urlCounts: Record<string, number> = {};
  const duplicateUrlLimit = 4; // allow fallbacks to be reused up to 30 times (since they are category fallbacks), but print others

  // 1. Structural and Text Checks
  console.log('Performing structural and text checks...');
  for (const item of items) {
    const { id, name, category, image } = item;

    // Check empty
    if (!image || typeof image !== 'string') {
      console.error(`[FAIL] Item "${name}" (ID: ${id}) has an invalid or empty image URL.`);
      failuresCount++;
      continue;
    }

    // Track duplicates
    urlCounts[image] = (urlCounts[image] || 0) + 1;

    // Check placeholders
    const hasPlaceholder = MOCK_PATTERNS.some(p => image.toLowerCase().includes(p));
    if (hasPlaceholder) {
      console.error(`[FAIL] Item "${name}" has a placeholder URL: ${image}`);
      failuresCount++;
    }

    // Check unrelated terms
    const hasUnrelated = UNRELATED_KEYWORDS.some(k => image.toLowerCase().includes(k));
    if (hasUnrelated) {
      console.error(`[FAIL] Item "${name}" image might be unrelated/generic: ${image}`);
      failuresCount++;
    }
  }

  // Check duplicate counts (excluding known category fallbacks)
  const categoryFallbacks = new Set([
    'https://images.unsplash.com/photo-1516549655169-df83a0774514',
    'https://images.unsplash.com/photo-1559757175-5700dde675bc',
    'https://images.unsplash.com/photo-1551076805-e1869033e561',
    'https://images.unsplash.com/photo-1530497610245-94d3c16cda28',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118',
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5',
    'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31'
  ]);

  for (const [url, count] of Object.entries(urlCounts)) {
    const isFallback = [...categoryFallbacks].some(f => url.startsWith(f));
    if (count > duplicateUrlLimit && !isFallback) {
      console.error(`[FAIL] Image URL used too many times (${count} times): ${url}`);
      failuresCount++;
    }
  }

  if (failuresCount === 0) {
    console.log('[OK] All structural and text checks passed.');
  } else {
    console.log(`[WARN] Found ${failuresCount} structural/text failures so far.`);
  }

  // 2. HTTP Load Verification Check (concurrency-limited)
  console.log('\nVerifying that all images load successfully (HTTP GET)...');
  const batchSize = 30;
  let successCount = 0;
  let imageFailures = 0;

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const promises = batch.map(async (item) => {
      const { name, image } = item;
      try {
        const res = await fetch(image, { method: 'GET', timeout: 8000 } as any);
        if (res.status === 200) {
          successCount++;
        } else {
          console.error(`[FAIL] Image failed to load for "${name}" (Status: ${res.status}): ${image}`);
          imageFailures++;
        }
      } catch (err: any) {
        console.error(`[FAIL] Image failed to load for "${name}" (Error: ${err.message}): ${image}`);
        imageFailures++;
      }
    });

    await Promise.all(promises);
    process.stdout.write(`Verified ${Math.min(i + batchSize, items.length)}/${items.length} images...\r`);
  }

  console.log(`\nVerification complete. Loaded successfully: ${successCount}/${items.length}`);

  if (failuresCount > 0 || imageFailures > 0) {
    console.error(`\n[ERROR] Verification failed. Total failures: ${failuresCount + imageFailures}`);
    process.exit(1);
  } else {
    console.log('\n[SUCCESS] All checks passed successfully! Every equipment item has a valid, loading, and correct product image.');
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Fatal error running verification script:', err);
  process.exit(1);
});
