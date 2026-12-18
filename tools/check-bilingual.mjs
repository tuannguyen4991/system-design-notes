#!/usr/bin/env node
// Kiểm tra file song ngữ Readme.vi.md:
//   1. Mọi dòng có nội dung của bản gốc Readme.md đều có mặt nguyên văn và đúng thứ tự.
//   2. Mỗi heading / đoạn văn / mục danh sách của bản gốc đều có bản dịch (dòng "> ...") ngay bên dưới.
//
// Cách dùng: node tools/check-bilingual.mjs "01. Scaling"

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chapter = process.argv[2];
if (!chapter) {
  console.error('Cách dùng: node tools/check-bilingual.mjs "NN. Tên chương"');
  process.exit(1);
}
const dir = path.resolve(ROOT, chapter);
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').split('\n');
const orig = read('Readme.md');
const bi = read('Readme.vi.md');

const isVi = (l) => /^\s*>/.test(l);
const norm = (l) => l.replace(/\s+$/, '');

// 1. Bản gốc được giữ nguyên văn, đúng thứ tự.
const errors = [];
const origLines = orig.map(norm).filter((l) => l.trim());
const biOrigLines = bi.map(norm).filter((l) => l.trim() && !isVi(l));
let j = 0;
for (const line of origLines) {
  while (j < biOrigLines.length && biOrigLines[j] !== line) j++;
  if (j === biOrigLines.length) {
    errors.push(`Thiếu hoặc bị sửa dòng gốc: "${line.trim().slice(0, 80)}"`);
    j = 0; // tiếp tục tìm các dòng sau từ đầu để không báo lỗi dây chuyền
  } else j++;
}
const extra = biOrigLines.length - origLines.length;

// 2. Mỗi khối gốc cần dịch đều có dòng "> ..." theo sau (bỏ qua các dòng nối tiếp của cùng một khối).
const NEEDS_TRANSLATION = (l) =>
  /^\s*(#{1,6}\s|[-*]\s|\d+\.\s)/.test(l) || (/^\s*\w/.test(l) && !/^\s*</.test(l));
const missing = [];
for (let i = 0; i < bi.length; i++) {
  const l = bi[i];
  if (!l.trim() || isVi(l) || !NEEDS_TRANSLATION(l)) continue;
  const prev = bi[i - 1] ?? '';
  const isContinuation = prev.trim() && !isVi(prev) && !/^\s*(#{1,6}\s|[-*]\s|\d+\.\s|<|---)/.test(l);
  if (isContinuation) continue;
  // tìm dòng có nội dung tiếp theo không phải dòng nối tiếp
  let k = i + 1;
  while (k < bi.length && bi[k].trim() && !isVi(bi[k]) && !/^\s*(#{1,6}\s|[-*]\s|\d+\.\s|<|---)/.test(bi[k])) k++;
  while (k < bi.length && !bi[k].trim()) k++;
  if (!isVi(bi[k] ?? '')) missing.push(`dòng ${i + 1}: "${l.trim().slice(0, 70)}"`);
}

// Các mục danh sách ngắn (tên riêng, liệt kê) không cần dịch thì chỉ cảnh báo, không tính là lỗi.
if (errors.length) {
  console.error(`✖ ${errors.length} dòng gốc bị thiếu/sửa:\n  - ${errors.join('\n  - ')}`);
}
if (missing.length) {
  console.warn(`⚠ ${missing.length} khối gốc chưa có bản dịch ngay bên dưới (bỏ qua nếu là tên riêng/liệt kê):\n  - ${missing.join('\n  - ')}`);
}
if (extra > 0) console.warn(`⚠ Có ${extra} dòng không phải bản dịch được thêm vào (header, ảnh, ghi chú...)`);
if (!errors.length) console.log(`✔ Giữ nguyên ${origLines.length} dòng gốc, đúng thứ tự.`);
process.exit(errors.length ? 1 : 0);
