import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const subDir = path.join(distDir, 'hallomatices');

// Clean target subfolder before populating from dist/
fs.rmSync(subDir, { recursive: true, force: true });
fs.mkdirSync(subDir, { recursive: true });

function copyRecursive(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    // Skip images/ (420MB served via matices.ch) and hallomatices/ itself
    if (src === distDir && (entry.name === 'images' || entry.name === 'hallomatices')) {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyRecursive(distDir, subDir);

// Customize .htaccess for hallo.matices.ch so /images/* resolves via matices.ch
const subHtaccessPath = path.join(subDir, '.htaccess');
if (fs.existsSync(subHtaccessPath)) {
  let htaccess = fs.readFileSync(subHtaccessPath, 'utf8');
  htaccess = htaccess.replace(
    'RewriteRule ^default\\.php$ / [R=301,L]',
    'RewriteRule ^default\\.php$ / [R=301,L]\n\n  # Serve media assets from primary domain without duplicating 420MB\n  RewriteRule ^images/(.*)$ https://matices.ch/images/$1 [R=301,L]'
  );
  fs.writeFileSync(subHtaccessPath, htaccess, 'utf8');
}

// Tailor metadata & pre-render fallback for hallo.matices.ch (Textildruck, Stickerei & Merch)
const subIndexPath = path.join(subDir, 'index.html');
if (fs.existsSync(subIndexPath)) {
  let html = fs.readFileSync(subIndexPath, 'utf8');
  html = html
    .replace(
      '<title>matices.ch — Visual Direction & Editorial Photography</title>',
      '<title>hallo.matices.ch — Textildruck, Stickerei & Custom Merch | matices</title>'
    )
    .replace(
      '<link rel="canonical" href="https://matices.ch/" />',
      '<link rel="canonical" href="https://hallo.matices.ch/" />'
    );
  fs.writeFileSync(subIndexPath, html, 'utf8');
}

console.log('Prepared dist/hallomatices/ for hallo.matices.ch');
