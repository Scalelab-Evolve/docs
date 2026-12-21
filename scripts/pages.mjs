import { mkdirSync, writeFileSync } from 'node:fs';

// Pages serves files directly and cannot run Next.js redirects.
for (const lang of ['zh', 'en']) {
  for (const dir of [lang, lang + '/docs', ...(lang === 'zh' ? [''] : [])]) {
    const target = '../'.repeat(dir ? dir.split('/').length : 0) + lang + '/docs/roborsibench/';
    mkdirSync('out/' + dir, { recursive: true });
    writeFileSync('out/' + dir + '/index.html',
      '<!doctype html><html lang="' + lang + '"><meta charset="utf-8">' +
      '<meta http-equiv="refresh" content="0;url=' + target + '">' +
      '<title>RoboEvolve Docs</title><a href="' + target + '">RoboEvolve Docs</a></html>');
  }
}
