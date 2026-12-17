#!/usr/bin/env node
/**
 * French typography checker for the page's text content.
 *
 * Usage: node tools/qa/check-french.mjs <file.html> [...]
 *
 * Checks text nodes and the alt / title / aria-label attributes for:
 *   - straight apostrophe or straight quotes in French prose
 *   - a normal space before ; : ! ? or a missing space
 *   - normal spaces inside French guillemets
 *   - the narrow no-break space U+202F (avoided: missing from the fonts)
 *   - "1er" without <sup>er</sup>
 *   - time written "15:00" or "15h00" instead of "15 h 00"
 *   - a decimal point between digits (French uses a comma)
 *
 * Exits 2 when any error is found, 0 otherwise.
 */
import { readFileSync } from 'node:fs';

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: node tools/qa/check-french.mjs <file.html> [...]');
  process.exit(1);
}

const NBSP = '\u00A0';
const NNBSP = '\u202F';
let errors = 0;

const decode = (s) =>
  s.replace(/&nbsp;/g, NBSP)
    .replace(/&amp;/g, '&')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&#8239;/g, NNBSP)
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');

const context = (line, i) => {
  const start = Math.max(0, i - 35);
  return JSON.stringify(line.slice(start, i + 35));
};

/** Checks one string of French prose. */
function checkText(text, where) {
  const report = (i, msg) => {
    errors++;
    console.log(`${where}  ${msg}  near ${context(text, i)}`);
  };
  for (const m of text.matchAll(/[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/g)) report(m.index, 'straight apostrophe, use ’');
  for (const m of text.matchAll(/"[^"<>]{3,}"/g)) report(m.index, 'straight double quotes, use « »');
  for (const m of text.matchAll(/ [;:!?]/g)) report(m.index + 1, 'normal space before punctuation, use &nbsp;');
  for (const m of text.matchAll(/[A-Za-zÀ-ÿ][;:!?]/g)) report(m.index + 1, 'missing space before punctuation');
  for (const m of text.matchAll(/«[^ \u00A0]/g)) report(m.index, 'missing space after «');
  for (const m of text.matchAll(/[^ \u00A0]»/g)) report(m.index + 1, 'missing space before »');
  for (const m of text.matchAll(/« /g)) report(m.index + 1, 'normal space after «, use &nbsp;');
  for (const m of text.matchAll(/\u202F/g)) report(m.index, 'U+202F narrow no-break space, use U+00A0');
  for (const m of text.matchAll(/\b1er\b/g)) report(m.index, '1er: use 1<sup>er</sup>');
  for (const m of text.matchAll(/\b\d{1,2}\s?[:h]\d{2}\b/g)) report(m.index, 'time format, use « 15 h 00 »');
  // Licence names keep their dotted version (CC BY 2.5, CC BY-SA 4.0...): mask them before the decimal check.
  const masked = text.replace(/\bCC(?:\s|-)[A-Za-z0-9 .-]*\d+\.\d+/g, (m) => ' '.repeat(m.length));
  for (const m of masked.matchAll(/\b\d+\.\d+\b/g)) report(m.index, 'decimal point between digits, French uses a comma');
}

for (const file of files) {
  const html = readFileSync(file, 'utf8')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');

  // Text nodes only, with their line numbers.
  const tagOrText = /(<[^>]*>)|([^<]+)/g;
  let m;
  while ((m = tagOrText.exec(html))) {
    if (m[2] === undefined) continue; // a tag
    const text = decode(m[2]);
    if (!text.trim()) continue;
    const lineNo = html.slice(0, m.index).split('\n').length;
    checkText(text, `${file}:${lineNo}`);
  }

  // User-facing attributes.
  const attrRe = /\b(alt|title|aria-label)="([^"]*)"/g;
  while ((m = attrRe.exec(html))) {
    const text = decode(m[2]);
    if (!text.trim()) continue;
    const lineNo = html.slice(0, m.index).split('\n').length;
    checkText(text, `${file}:${lineNo} [${m[1]}]`);
  }
}

console.log(errors ? `\n${errors} error(s) found.` : '\nNo French typography error found.');
process.exit(errors ? 2 : 0);
