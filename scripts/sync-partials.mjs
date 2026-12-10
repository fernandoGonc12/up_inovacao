// Copia partials/header.html e partials/footer.html para dentro de cada página,
// para que menu, CNPJ e endereço existam no HTML sem depender de JavaScript
// (buscadores, IAs e leitores de texto não executam JS).
// Uso: node scripts/sync-partials.mjs   (rode depois de editar qualquer partial)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const partials = {
  header: readFileSync(join(root, 'partials/header.html'), 'utf8').trim(),
  footer: readFileSync(join(root, 'partials/footer.html'), 'utf8').trim(),
};

// Mesmo critério do antigo injetor em components.js: só prefixa URLs relativas.
const prefixUrls = (html, base) => !base ? html :
  html.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/)([^"]+)"/g, (_, attr, url) => `${attr}="${base}${url}"`);

const pages = readdirSync(root, { recursive: true })
  .map((p) => p.replaceAll('\\', '/'))
  .filter((p) => p.endsWith('.html') && !p.split('/').some((seg) => seg.startsWith('.') || seg === 'partials' || seg === 'node_modules'));

let changed = 0;
for (const page of pages) {
  const file = join(root, page);
  const original = readFileSync(file, 'utf8');
  const base = (original.match(/<html[^>]*\sdata-base="([^"]*)"/) || [])[1] || '';
  let html = original;

  for (const [name, content] of Object.entries(partials)) {
    const block = `<!-- partial:${name} (gerado por scripts/sync-partials.mjs; edite partials/${name}.html) -->\n${prefixUrls(content, base)}\n<!-- /partial:${name} -->`;
    const existing = new RegExp(`<!-- partial:${name} [\\s\\S]*?<!-- /partial:${name} -->`);
    const placeholder = `<div id="site-${name}"></div>`;
    if (existing.test(html)) html = html.replace(existing, () => block);
    else if (html.includes(placeholder)) html = html.replace(placeholder, () => block);
    else continue; // página sem header/footer

    const count = html.split(`<!-- partial:${name} `).length - 1;
    if (count !== 1) throw new Error(`${page}: esperado 1 bloco partial:${name}, encontrei ${count}`);
  }

  if (html !== original) {
    writeFileSync(file, html);
    changed++;
    console.log('atualizado:', page);
  }
}
console.log(`${changed} página(s) alterada(s) de ${pages.length}.`);
