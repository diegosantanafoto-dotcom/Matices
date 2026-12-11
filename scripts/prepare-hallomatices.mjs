import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const subDir = path.join(distDir, 'hallomatices');
const customSiteDir = path.resolve('hallomatices-site');
const publicDir = path.resolve('public');

if (!fs.existsSync(customSiteDir)) {
  throw new Error('Missing hallomatices-site directory');
}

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

const structuredDataBlock = `  <meta property="og:type" content="website">
  <meta property="og:site_name" content="matices">
  <meta property="og:title" content="matices — Textildruck, Stickerei &amp; Social Media Content | St. Gallen">
  <meta property="og:description" content="Personalisierte Kleidung, Textildruck (DTF, Stickerei, Vinilo Textil) und Social-Media-Content in St. Gallen, Schweiz.">
  <meta property="og:url" content="https://matices.ch/">
  <meta property="og:image" content="https://matices.ch/hero-model-camiseta.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="alternate" type="text/markdown" href="https://matices.ch/index.md">
  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": "https://matices.ch/#organization",
          "name": "matices studio",
          "url": "https://matices.ch/",
          "logo": "https://matices.ch/logo-matices.jpg",
          "image": "https://matices.ch/hero-model-camiseta.jpg",
          "description": "Textildruck, Stickerei, personalisierte Kleidung (DTF, Bordado, Vinilo) und Social Media Content in St. Gallen, Schweiz.",
          "email": "hallomatices@gmail.com",
          "telephone": "+41 76 705 95 34",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "St. Gallen",
            "addressCountry": "CH"
          },
          "areaServed": {
            "@type": "Country",
            "name": "Switzerland"
          },
          "sameAs": [
            "https://www.instagram.com/matices.ch_",
            "https://www.facebook.com/matices.ch"
          ]
        },
        {
          "@type": "WebSite",
          "@id": "https://matices.ch/#website",
          "url": "https://matices.ch/",
          "name": "matices",
          "inLanguage": ["de", "en"],
          "publisher": {
            "@id": "https://matices.ch/#organization"
          }
        }
      ]
    }
  </script>
</head>`;

const webMcpScript = `  <script>
    (() => {
      const modelContext = navigator.modelContext;
      if (!modelContext || typeof modelContext.registerTool !== 'function') return;
      const tools = [
        {
          name: 'get_studio_info',
          description: 'Get studio contact details, location (St. Gallen, Switzerland), and supported languages (DE/EN) for matices.',
          inputSchema: { type: 'object', properties: {} },
          execute: async () => ({
            content: [{
              type: 'text',
              text: JSON.stringify({
                studio: 'matices studio',
                url: 'https://matices.ch',
                location: 'St. Gallen, Switzerland',
                languages: ['de', 'en'],
                email: 'hallomatices@gmail.com',
                whatsapp: '+41 76 705 95 34',
                instagram: 'https://www.instagram.com/matices.ch_',
                facebook: 'https://www.facebook.com/matices.ch'
              })
            }]
          })
        },
        {
          name: 'list_print_and_social_services',
          description: 'List custom apparel printing techniques and social media content services offered by matices.',
          inputSchema: { type: 'object', properties: {} },
          execute: async () => ({
            content: [{
              type: 'text',
              text: JSON.stringify({
                apparel: ['DTF-Druck', 'Stickerei (Bordado)', 'Vinilo Textil', 'T-Shirts & Hoodies 240-380 GSM', 'Workwear & Event-Merchandise'],
                content: ['9:16 Reels & Kurzvideos', 'Produkt- & Studiofotografie', 'Kataloge & Lookbooks', 'Monatliche Social-Media-Betreuung']
              })
            }]
          })
        },
        {
          name: 'open_quote_request',
          description: 'Scroll to the contact and quote section on matices.ch.',
          inputSchema: { type: 'object', properties: {} },
          execute: async () => {
            const target = document.getElementById('contacto');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            return {
              content: [{ type: 'text', text: 'Opened contact section (#contacto) on matices.ch' }]
            };
          }
        }
      ];
      for (const tool of tools) {
        try {
          modelContext.registerTool(tool);
        } catch {
          // Ignore duplicate tool registration
        }
      }
    })();
  </script>
</body>`;

// 1. Rebuild clean dist/ root for main matices.ch from hallomatices-site/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
copyRecursive(customSiteDir, distDir);

// 2. Customize root dist/index.html for https://matices.ch/
const rootIndexPath = path.join(distDir, 'index.html');
let rootHtml = fs.readFileSync(rootIndexPath, 'utf8');
rootHtml = rootHtml.replace(
  '<link rel="canonical" href="https://hallo.matices.ch/">',
  '<link rel="canonical" href="https://matices.ch/">'
);
rootHtml = rootHtml.replace('</head>', structuredDataBlock);
rootHtml = rootHtml.replace('</body>', webMcpScript);
fs.writeFileSync(rootIndexPath, rootHtml, 'utf8');

// 3. Copy root Agent-Ready & Apache config files from public/
const rootPublicFiles = [
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'index.md',
  '404.html',
  'default.php',
  'CNAME',
];

for (const fileName of rootPublicFiles) {
  const srcPath = path.join(publicDir, fileName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(distDir, fileName));
  }
}

const wellKnownSrc = path.join(publicDir, '.well-known');
if (fs.existsSync(wellKnownSrc)) {
  copyRecursive(wellKnownSrc, path.join(distDir, '.well-known'));
}

// 4. Populate dist/hallomatices/ so hallo.matices.ch keeps working cleanly too
fs.mkdirSync(subDir, { recursive: true });
copyRecursive(customSiteDir, subDir);

for (const helperFile of ['404.html', 'default.php']) {
  const helperSrc = path.join(distDir, helperFile);
  if (fs.existsSync(helperSrc)) {
    fs.copyFileSync(helperSrc, path.join(subDir, helperFile));
  }
}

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

console.log('Prepared dist/ (matices.ch) and dist/hallomatices/ (hallo.matices.ch) from hallomatices-site/');
