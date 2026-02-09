#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { sanitizeHtml } = require('./sanitize');

const ROOT = path.join(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PARTIALS_DIR = path.join(ROOT, 'partials');
const TEMPLATE_DIR = path.join(ROOT, 'templates');
const DATA_FILE = path.join(ROOT, 'data', 'templates.json');

function loadPartials() {
  const entries = fs.readdirSync(PARTIALS_DIR);
  const partials = {};
  entries.forEach((file) => {
    const key = path.basename(file, path.extname(file));
    partials[key] = fs.readFileSync(path.join(PARTIALS_DIR, file), 'utf8');
  });
  return partials;
}

function hydrateTemplate(html, partials, tokens = {}) {
  let output = html.replace(/{{>\s*(\w+)\s*}}/g, (_, partialName) => {
    return partials[partialName] || `<!-- Missing partial: ${partialName} -->`;
  });

  output = output.replace(/{{\s*(\w+)\s*}}/g, (_, tokenName) => {
    if (tokens[tokenName]) {
      return tokens[tokenName];
    }
    return `{{${tokenName}}}`;
  });

  return sanitizeHtml(output);
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function cleanDist() {
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  ensureDir(DIST_DIR);
}

function buildPreviewPage(templates) {
  const cards = templates
    .map((tpl) => {
      return `
        <article class="card">
          <div class="card__meta">
            <p class="card__tag">${tpl.category}</p>
            <h2>${tpl.title}</h2>
            <p>${tpl.summary}</p>
            <p class="card__size">${(tpl.size / 1024).toFixed(1)} KB</p>
          </div>
          <div class="card__actions">
            <a href="./${tpl.output}" target="_blank" rel="noopener">Open standalone</a>
          </div>
        </article>
      `;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Email Lab Preview</title>
    <style>
      :root {
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        color-scheme: light dark;
        background: #0f1115;
        color: #f0f4ff;
      }
      body {
        margin: 0;
        padding: 2rem 1rem 3rem;
      }
      .container {
        max-width: 960px;
        margin: 0 auto;
      }
      h1 {
        font-size: 1.75rem;
        margin-bottom: 1rem;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1rem;
      }
      .card {
        border-radius: 0.75rem;
        padding: 1.25rem;
        background: rgba(15, 16, 19, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      .card__tag {
        font-size: 0.75rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #8ea5ff;
        margin: 0 0 0.5rem;
      }
      .card__meta h2 {
        margin: 0;
        font-size: 1.25rem;
      }
      .card__meta p {
        margin: 0.5rem 0;
        color: rgba(240, 244, 255, 0.8);
      }
      .card__size {
        font-size: 0.85rem;
        color: #9bb0ff;
      }
      .card__actions a {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        margin-top: 0.75rem;
        color: #e3ff7f;
        text-decoration: none;
        font-weight: 600;
      }
      footer {
        margin-top: 2rem;
        font-size: 0.85rem;
        color: rgba(240, 244, 255, 0.7);
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Email Platform Lab Preview</h1>
      <p>Templates render exactly as shipped—open them individually to inspect client-specific hacks.</p>
      <section class="grid">
        ${cards}
      </section>
      <footer>
        Generated ${new Date().toISOString()}. Keep file sizes < 90KB to avoid Gmail clipping.
      </footer>
    </div>
  </body>
</html>`;

  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html);
}

function buildEmails() {
  const partials = loadPartials();
  const templates = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  cleanDist();
  const manifest = templates.map((tpl) => {
    const templatePath = path.join(TEMPLATE_DIR, tpl.file);
    const templateHtml = fs.readFileSync(templatePath, 'utf8');
    const outputHtml = hydrateTemplate(templateHtml, partials, tpl.tokens);
    fs.writeFileSync(path.join(DIST_DIR, tpl.output), outputHtml);
    const size = Buffer.byteLength(outputHtml, 'utf8');
    return {
      title: tpl.title,
      category: tpl.category,
      summary: tpl.summary,
      output: tpl.output,
      size
    };
  });
  buildPreviewPage(manifest);
  fs.writeFileSync(path.join(DIST_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`Built ${manifest.length} email templates.`);
}

if (require.main === module) {
  try {
    buildEmails();
  } catch (error) {
    console.error('Email build failed:', error);
    process.exit(1);
  }
}

module.exports = { buildEmails };
