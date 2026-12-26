#!/usr/bin/env node
// Xuất Readme của một chương ra PDF (có nhúng ảnh) để upload lên NotebookLM.
//
// Cách dùng:
//   node tools/export-pdf/export-pdf.mjs "01. Scaling"              # bản song ngữ Readme.vi.md (mặc định)
//   node tools/export-pdf/export-pdf.mjs "01. Scaling" --lang en    # chỉ bản gốc tiếng Anh
//   node tools/export-pdf/export-pdf.mjs "01. Scaling" --lang both  # song ngữ + bản gốc (thường không cần)
//   node tools/export-pdf/export-pdf.mjs --all-translated           # mọi chương đã có Readme.vi.md
//   node tools/export-pdf/export-pdf.mjs --glossary-only            # chỉ xuất glossary có đánh số phiên bản
//
// Biến môi trường: CHROME_PATH (nếu Chrome không nằm ở vị trí mặc định).

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marked } from 'marked';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_DIR = path.join(ROOT, 'export');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const CSS = `
  @page { size: A4; margin: 16mm 14mm; }
  body { font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; font-size: 11pt;
         line-height: 1.55; color: #1f2328; }
  h1 { font-size: 20pt; border-bottom: 2px solid #d0d7de; padding-bottom: 6px; }
  h2 { font-size: 15pt; border-bottom: 1px solid #d0d7de; padding-bottom: 4px; margin-top: 26px; }
  h3 { font-size: 12.5pt; margin-top: 18px; }
  h1, h2, h3, h4 { break-after: avoid; }
  code { background: #f2f4f7; padding: 1px 4px; border-radius: 4px; font-size: 0.92em; }
  pre { background: #f6f8fa; padding: 10px; border-radius: 6px; white-space: pre-wrap; }
  pre code { background: none; padding: 0; }
  blockquote { border-left: 3px solid #9ec5fe; margin: 2px 0 8px; padding: 1px 10px;
               color: #0b4f9c; background: none; }
  blockquote p { margin: 2px 0; }
  h1 + blockquote, h2 + blockquote, h3 + blockquote, h4 + blockquote
    { border-left: none; padding-left: 0; margin-top: -6px; font-size: 1.05em; }
  h1 + blockquote { font-size: 1.35em; }
  blockquote.note { border-left: 4px solid #2f81f7; background: #f0f6ff; color: #33415c;
                    padding: 6px 12px; margin: 10px 0; }
  li > p { margin: 2px 0; }
  li { margin-bottom: 4px; }
  table { border-collapse: collapse; margin: 10px 0; }
  th, td { border: 1px solid #d0d7de; padding: 4px 8px; }
  hr { border: none; border-top: 1px solid #e5e7eb; margin: 20px 0; }
  div[style] { margin-left: 0 !important; text-align: center; }
  img { width: auto !important; max-width: 100%; max-height: 20cm; break-inside: avoid; }
  .lang-break { break-before: page; }
  .lang-label { font-size: 9pt; color: #57606a; text-transform: uppercase; letter-spacing: 1px; }
`;

function die(msg) {
  console.error(`✖ ${msg}`);
  process.exit(1);
}

function slugify(dirName) {
  return dirName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function findChrome() {
  const found = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
  if (!found) die('Không tìm thấy Chrome/Chromium. Đặt biến môi trường CHROME_PATH.');
  return found;
}

/** Chuyển markdown → HTML, đổi src ảnh thành đường dẫn file:// tuyệt đối và kiểm tra ảnh tồn tại. */
function renderMarkdown(mdFile) {
  const chapterDir = path.dirname(mdFile);
  const md = fs.readFileSync(mdFile, 'utf8');
  const html = marked.parse(md, { gfm: true });
  const missing = [];
  let count = 0;
  const fixed = html.replace(/(<img\b[^>]*?\bsrc=)(["'])(.*?)\2/gi, (m, pre, q, src) => {
    if (/^(https?:|data:|file:)/i.test(src)) return m;
    const abs = path.resolve(chapterDir, decodeURIComponent(src));
    count++;
    if (!fs.existsSync(abs)) missing.push(src);
    return `${pre}${q}${pathToFileURL(abs).href}${q}`;
  });
  if (missing.length) die(`${path.relative(ROOT, mdFile)}: không tìm thấy ảnh:\n  - ${missing.join('\n  - ')}`);
  // Khối ghi chú (💡 ND, 🇻🇳 header) được tô nền riêng để phân biệt với dòng dịch thường.
  const styled = fixed.replace(/<blockquote>(\s*<p>\s*(?:💡|🇻🇳))/gu, '<blockquote class="note">$1');
  return { html: styled, images: count };
}

function exportChapter(chapterArg, lang) {
  const chapterDir = path.resolve(ROOT, chapterArg);
  if (!fs.existsSync(chapterDir)) die(`Không tìm thấy thư mục chương: ${chapterArg}`);
  const dirName = path.basename(chapterDir);

  const parts = [];
  if (lang === 'vi' || lang === 'both') {
    const f = path.join(chapterDir, 'Readme.vi.md');
    if (!fs.existsSync(f)) die(`Chưa có bản dịch: ${path.relative(ROOT, f)}`);
    parts.push({ label: 'Song ngữ', ...renderMarkdown(f) });
  }
  if (lang === 'en' || lang === 'both') {
    parts.push({ label: 'Bản gốc – English', ...renderMarkdown(path.join(chapterDir, 'Readme.md')) });
  }

  const body = parts
    .map((p, i) =>
      `<section class="${i ? 'lang-break' : ''}">` +
      (parts.length > 1 ? `<div class="lang-label">${p.label}</div>` : '') +
      `${p.html}</section>`)
    .join('\n');
  const doc = `<!doctype html><html lang="${lang === 'en' ? 'en' : 'vi'}"><head><meta charset="utf-8">
<title>${dirName}</title><style>${CSS}</style></head><body>${body}</body></html>`;

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'export-pdf-'));
  const htmlFile = path.join(tmp, 'chapter.html');
  fs.writeFileSync(htmlFile, doc);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const suffix = lang === 'both' ? 'vi-en' : lang;
  const outFile = path.join(OUT_DIR, `${slugify(dirName)}.${suffix}.pdf`);

  try {
    execFileSync(findChrome(), [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--allow-file-access-from-files',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      '--no-pdf-header-footer',
      `--print-to-pdf=${outFile}`,
      pathToFileURL(htmlFile).href,
    ], { stdio: ['ignore', 'ignore', 'pipe'], timeout: 120_000 });
  } catch (err) {
    const stderr = err.stderr?.toString().trim().split('\n').slice(0, 5).join('\n') ?? '';
    die(`Chrome lỗi khi in PDF (${err.signal ?? `exit ${err.status}`}).\n${stderr}`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  if (!fs.existsSync(outFile)) die('Chrome không tạo được file PDF.');
  const kb = Math.round(fs.statSync(outFile).size / 1024);
  const imgs = parts.map((p) => `${p.label}: ${p.images} ảnh`).join(', ');
  console.log(`✔ ${path.relative(ROOT, outFile)} (${kb} KB; ${imgs})`);
}

// ---- glossary ----
// NotebookLM không ghi đè nguồn khi upload file trùng tên, nên mỗi lần export sẽ tạo một bản
// glossary có tên kèm số chương mới nhất (vd. glossary-den-chuong-03.vi.md) để dễ phân biệt bản cũ/mới.
function exportGlossary() {
  const src = path.join(ROOT, 'GLOSSARY.vi.md');
  if (!fs.existsSync(src)) return;
  const nums = fs.readdirSync(ROOT)
    .filter((d) => /^\d{2}\./.test(d) && fs.existsSync(path.join(ROOT, d, 'Readme.vi.md')))
    .map((d) => d.slice(0, 2))
    .sort();
  const last = nums.at(-1) ?? '00';
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^glossary-.*\.vi\.md$/.test(f)) fs.rmSync(path.join(OUT_DIR, f));
  }
  const name = `glossary-den-chuong-${last}.vi.md`;
  const today = new Date().toISOString().slice(0, 10);
  const body = fs.readFileSync(src, 'utf8')
    .replace(/^(# .*\n)/, `$1\n> Phiên bản: cập nhật đến chương ${last} (${today}).\n`);
  fs.writeFileSync(path.join(OUT_DIR, name), body);
  console.log(`✔ export/${name} (upload bản này lên NotebookLM, xóa bản glossary cũ)`);
}

// ---- main ----
const args = process.argv.slice(2);
if (args.includes('--glossary-only')) {
  exportGlossary();
  process.exit(0);
}
const langIdx = args.indexOf('--lang');
const langValueIdx = langIdx >= 0 ? langIdx + 1 : -1;
const lang = langValueIdx >= 0 ? args[langValueIdx] : 'vi';
if (!['vi', 'en', 'both'].includes(lang)) die('--lang phải là vi | en | both');

if (args.includes('--all-translated')) {
  const chapters = fs.readdirSync(ROOT)
    .filter((d) => /^\d{2}\./.test(d) && fs.existsSync(path.join(ROOT, d, 'Readme.vi.md')))
    .sort();
  if (!chapters.length) die('Chưa có chương nào được dịch.');
  chapters.forEach((c) => exportChapter(c, lang));
} else {
  const chapter = args.find((a, i) => !a.startsWith('--') && i !== langValueIdx);
  if (!chapter) die('Thiếu tên thư mục chương. Ví dụ: node tools/export-pdf/export-pdf.mjs "01. Scaling"');
  exportChapter(chapter, lang);
}
exportGlossary();
