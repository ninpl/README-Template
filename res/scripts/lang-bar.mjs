import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const outputDir = path.join(root, 'res', 'languages');
const languages = [
  { code: 'es', label: 'Español', current: 'Español (idioma actual)', readme: 'README.md' },
  { code: 'en', label: 'English', current: 'English (current language)', readme: 'README.en.md' },
];
const themes = ['light', 'dark'];
const states = ['active', 'inactive'];

function svg(label, currentLabel, state, theme) {
  const active = state === 'active';
  const dark = theme === 'dark';
  const background = active ? (dark ? '#f0f6fc' : '#24292f') : (dark ? '#161b22' : '#ffffff');
  const foreground = active ? (dark ? '#24292f' : '#ffffff') : (dark ? '#c9d1d9' : '#57606a');
  const border = active ? background : (dark ? '#30363d' : '#d0d7de');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="32" viewBox="0 0 112 32" role="img" aria-labelledby="title">\n` +
    `  <title id="title">${active ? currentLabel : label}</title>\n` +
    `  <rect x=".5" y=".5" width="111" height="31" rx="8" fill="${background}" stroke="${border}"/>\n` +
    `  <text x="56" y="21" fill="${foreground}" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="600" text-anchor="middle">${label}</text>\n` +
    `</svg>\n`;
}

await mkdir(outputDir, { recursive: true });
for (const language of languages) {
  for (const state of states) {
    for (const theme of themes) {
      const filename = `${language.code}-${state}-${theme}.svg`;
      await writeFile(path.join(outputDir, filename), svg(language.label, language.current, state, theme), 'utf8');
    }
  }
}

for (const current of languages) {
  const readmePath = path.join(root, current.readme);
  const source = await readFile(readmePath, 'utf8');
  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  const entries = languages.map((language) => {
    const state = language.code === current.code ? 'active' : 'inactive';
    const href = language.code === current.code ? '#readme-template' : `./${language.readme}`;
    const alt = language.label.replaceAll('&', '&amp;');
    return `  <a href="${href}"><picture><source media="(prefers-color-scheme: dark)" srcset="./res/languages/${language.code}-${state}-dark.svg"><img src="./res/languages/${language.code}-${state}-light.svg" alt="${alt}" height="32"></picture></a>`;
  }).join(newline);
  const block = `<!-- languages:start · node res/scripts/lang-bar.mjs -->${newline}${entries}${newline}<!-- languages:end -->`;
  const updated = source.replace(/<!--[ ]*languages:start[^\n]*-->[\s\S]*?<!--[ ]*languages:end[ ]*-->/, block);
  if (updated === source && !source.includes('<!-- languages:start')) {
    throw new Error(`Missing language markers in ${current.readme}`);
  }
  if (updated !== source) await writeFile(readmePath, updated, 'utf8');
}

console.log(`Generated localized language bars for ${languages.map(({ code }) => code).join(', ')}.`);
