import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const subDir = path.join(distDir, 'hallomatices');
const customSiteDir = path.resolve('hallomatices-site');

if (!fs.existsSync(customSiteDir)) {
  throw new Error('Missing hallomatices-site directory for hallo.matices.ch');
}

// Clean target subfolder before populating from hallomatices-site/
fs.rmSync(subDir, { recursive: true, force: true });
fs.mkdirSync(subDir, { recursive: true });

function copyRecursive(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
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

copyRecursive(customSiteDir, subDir);

// Copy shared 404 page and default.php safeguard
const notFoundSrc = path.join(distDir, '404.html');
if (fs.existsSync(notFoundSrc)) {
  fs.copyFileSync(notFoundSrc, path.join(subDir, '404.html'));
}
const defaultPhpSrc = path.join(distDir, 'default.php');
if (fs.existsSync(defaultPhpSrc)) {
  fs.copyFileSync(defaultPhpSrc, path.join(subDir, 'default.php'));
}

// Write clean .htaccess for hallo.matices.ch standalone static site
const subHtaccess = `DirectoryIndex index.html index.php
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Redirect Hostinger default.php cleanly to /
  RewriteRule ^default\\.php$ / [R=301,L]
</IfModule>
`;
fs.writeFileSync(path.join(subDir, '.htaccess'), subHtaccess, 'utf8');

console.log('Prepared dist/hallomatices/ from hallomatices-site/ for hallo.matices.ch');
