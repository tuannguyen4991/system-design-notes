---
name: translate-chapter
description: >-
  Use this skill when the user asks to translate a chapter of the system design notes into Vietnamese
  (e.g. "dịch chương 5", "dịch bài 08. URL Shortener", "translate chapter 12"), to write study notes for a
  chapter ("ghi chú chương N"), or to re-export a translated chapter to PDF for NotebookLM.
---

# Dịch song ngữ một chương

Repo gồm 28 chương, mỗi chương nằm trong thư mục `NN. Tên chương/` với một file `Readme.md` (bản gốc tiếng Anh) và thư mục `images/`. Chỉ dịch khi người dùng yêu cầu, mỗi lần một chương.

Bản dịch là file **song ngữ** `NN. .../Readme.vi.md`: giữ nguyên văn bản gốc tiếng Anh, bản dịch tiếng Việt nằm **ngay bên dưới** từng heading, đoạn văn, mục danh sách. Không sửa `Readme.md`.

Mẫu tham khảo: [01. Scaling/Readme.vi.md](../../../01.%20Scaling/Readme.vi.md).

## Các bước

1. **Đọc** [GLOSSARY.vi.md](../../../GLOSSARY.vi.md), file mẫu ở trên, và `NN. .../Readme.md` của chương cần dịch.
2. **Viết** `NN. .../Readme.vi.md` theo đúng định dạng ở dưới.
   - Nếu file đã tồn tại thì không ghi đè. Hỏi người dùng trước, vì có thể họ đã tự sửa.
3. **Kiểm tra:**
   ```bash
   node tools/check-bilingual.mjs "NN. Tên chương"
   ```
   - Lệnh phải báo ✔. Có ✖ nghĩa là một dòng gốc bị sửa hoặc bị thiếu, phải sửa lại.
   - Cảnh báo ⚠ thì chỉ được bỏ qua nếu đó là tên riêng hoặc danh sách liệt kê, không cần dịch.
4. **Thêm thuật ngữ mới** (nếu có) vào `GLOSSARY.vi.md`, đặt đúng nhóm.
5. **Cập nhật mục lục** [Readme.vi.md](../../../Readme.vi.md) ở thư mục gốc: dịch tiêu đề chương, đổi link thành `.../Readme.vi.md`, đánh dấu ✅.
5b. **Thêm prompt ôn tập** vào cuối [PROMPTS.vi.md](../../../PROMPTS.vi.md): thêm một dòng vào bảng mục lục và một mục `<a id="chNN"></a>` theo đúng mẫu các chương trước, gồm: nguồn cần tick, dòng "Đã ôn", và 5 prompt (Audio Overview, Quiz, Flashcards, Mock interview, Câu hỏi đào sâu). Prompt phải bám vào nội dung cụ thể của chương (tên thành phần, số liệu, tình huống), không viết chung chung.
6. **Xuất PDF** cho NotebookLM (file song ngữ đã chứa bản gốc, nên chỉ cần `--lang vi`, là mặc định):
   ```bash
   node tools/export-pdf/export-pdf.mjs "NN. Tên chương"
   ```
   - Nếu chưa có thư mục `tools/export-pdf/node_modules` thì chạy `npm install --prefix tools/export-pdf` trước (cần mạng, phải chạy ngoài sandbox).
   - Lệnh export gọi Chrome headless, mà Chrome bị sandbox chặn (SIGTRAP), nên phải chạy lệnh này ngoài sandbox.
   - File PDF được ghi ra `export/NN-ten-chuong.vi.pdf` (thư mục `export/` đã gitignore). Script sẽ báo lỗi nếu thiếu ảnh.
   - Script tự tạo thêm `export/glossary-den-chuong-NN.vi.md` (bản glossary có số phiên bản, vì NotebookLM không ghi đè file trùng tên). Nhắc người dùng upload bản này lên NotebookLM và xóa bản glossary cũ.
7. **Ghi chú học tập:** khi người dùng gõ "ghi chú chương N" và dán các câu sai, chỗ chưa hiểu từ NotebookLM, ghi vào `notes/NN.md`. Mỗi mục gồm: câu hỏi, câu trả lời đúng, giải thích ngắn, và tham chiếu tới heading trong `Readme.vi.md`.
8. **Báo lại cho người dùng:** link tới file `.vi.md`, link tới file PDF, kết quả lệnh kiểm tra, các thuật ngữ mới đã thêm, và các ghi chú ND đã chèn.

## Định dạng song ngữ

- **Bản gốc giữ nguyên văn:** không sửa chữ, typo, chỗ ngắt dòng hay khoảng trắng trong dòng. Được phép chèn thêm dòng trống.
- **Bản dịch = dòng blockquote (`> `) đặt ngay dưới khối gốc tương ứng:**

  | Khối gốc | Bản dịch |
  |---|---|
  | Heading `## ...` | Dòng tiếp theo: `> **Tiêu đề tiếng Việt**` |
  | Đoạn văn | Một dòng trống, rồi `> bản dịch` |
  | Mục danh sách | Dòng tiếp theo, **thụt lề bằng cột nội dung của mục** (`- ` → 2 dấu cách, `1. ` → 3, mục con `   - ` → 6), rồi `> bản dịch` |
  | Mục bị ngắt thành nhiều dòng | Bản dịch đặt sau dòng cuối cùng của mục, dịch thành 1 câu liền mạch |
  | Ảnh `<div><img></div>`, `---`, code block | Giữ nguyên, không dịch |
  | Tên riêng, danh sách liệt kê ngắn (ví dụ "Key-Value Stores") | Có thể không dịch |

- **Đoạn văn dài** (hơn 3 câu): được phép dịch theo từng cụm 1–2 câu, nhưng mọi dòng blockquote vẫn phải nằm sau dòng gốc.
- **Thuật ngữ:** tuân thủ `GLOSSARY.vi.md`. Thuật ngữ thuộc mục A thì giữ tiếng Anh; lần đầu xuất hiện trong chương thì in đậm và giải thích trong ngoặc.
- **Không thêm hoặc bớt ý** so với bản gốc. Dịch theo đúng nghĩa; nếu bản gốc có typo hay sai ngữ pháp thì dịch theo ý đúng.
- **Ghi chú người dịch:** chỉ thêm khi thật sự hữu ích, viết dạng `> 💡 **ND:** ...` sau khối liên quan, tối đa khoảng 3 ghi chú mỗi chương.
- **Đầu file:** dòng H1 gốc, tiếp theo là dòng blockquote tiêu đề tiếng Việt, rồi một dòng trống và dòng sau:
  ```markdown
  > 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).
  ```
