import fs from 'node:fs';
import path from 'node:path';

const products = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/products.json'), 'utf8'));
const collections = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/collections.json'), 'utf8'));

const ids = new Set(products.map((p) => p.id));
const skus = new Set(products.map((p) => p.sku));
const names = new Set(products.map((p) => p.name));
const slugs = new Set(products.map((p) => p.slug));

const errors = [];

if (products.length !== 500) errors.push(`Expected 500 products, found ${products.length}`);
if (ids.size !== products.length) errors.push('Duplicate product IDs detected');
if (skus.size !== products.length) errors.push('Duplicate SKUs detected');
if (names.size !== products.length) errors.push('Duplicate product names detected');
if (slugs.size !== products.length) errors.push('Duplicate slugs detected');
if (collections.length !== 18) errors.push(`Expected 18 collections, found ${collections.length}`);

let totalImages = 0;
const missingImages = new Set();

for (const p of products) {
  if (!Array.isArray(p.galleryImages) || p.galleryImages.length !== 6) {
    errors.push(`Product ${p.sku} does not have 6 gallery images`);
    continue;
  }
  for (const g of p.galleryImages) {
    totalImages++;
    const filePath = path.join(process.cwd(), 'public', g.src);
    if (!fs.existsSync(filePath)) {
      missingImages.add(g.src);
    }
  }
  if (p.verificationStatus !== 'staging-demonstration') {
    errors.push(`Unexpected verificationStatus on ${p.sku}: ${p.verificationStatus}`);
  }
}

if (missingImages.size > 0) {
  errors.push(`Missing image files (${missingImages.size}): ${Array.from(missingImages).slice(0, 5).join(', ')}`);
}

// Ensure no login/account routes exist
for (const forbidden of ['src/app/login', 'src/app/register', 'src/app/signup', 'src/app/account']) {
  if (fs.existsSync(path.join(process.cwd(), forbidden))) {
    errors.push(`Forbidden customer account route exists: ${forbidden}`);
  }
}

if (errors.length > 0) {
  console.error('VERIFICATION FAILED:', errors);
  process.exit(1);
}

console.log(`VERIFIED: ${products.length} unique products, ${collections.length} collections, ${totalImages} gallery image positions, all files present on disk.`);
