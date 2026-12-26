# Học cùng NotebookLM

Antigravity làm tài liệu (dịch, xuất PDF, ghi chú). NotebookLM dùng để học (hỏi đáp, quiz, flashcard, podcast).

## Thiết lập một lần

1. Mở https://notebooklm.google.com, tạo notebook tên **System Design Interview**.
2. **Settings → Output language → Tiếng Việt.**
3. **Add source** → upload file glossary trong thư mục `export/` (tên dạng `glossary-den-chuong-NN.vi.md`) làm nguồn đầu tiên.
   - NotebookLM **không ghi đè** khi upload file trùng tên. Mỗi lần glossary có bản mới: upload file `glossary-den-chuong-NN` mới, rồi xóa bản cũ (di chuột vào nguồn → ⋮ → **Remove source**).
4. Bấm biểu tượng tùy chỉnh chat (**Configure chat → Custom**), dán đoạn sau:
   ```text
   Bạn là mentor system design cho kỹ sư Việt Nam đang luyện phỏng vấn.
   Luôn trả lời bằng tiếng Việt, giữ nguyên thuật ngữ kỹ thuật tiếng Anh theo file GLOSSARY.vi.md.
   Khi giải thích, ưu tiên: vì sao cần → hoạt động thế nào → trade-off → ví dụ thực tế.
   Trích dẫn đúng chương trong nguồn; nếu nguồn không đề cập thì nói rõ là kiến thức ngoài sách.
   ```

## Mỗi khi học một chương

| Bước | Ở đâu | Làm gì |
|---|---|---|
| 1 | Antigravity | Gõ: `dịch chương N`. Kết quả gồm file song ngữ `Readme.vi.md` và PDF trong `export/` |
| 2 | IDE | Đọc `NN. .../Readme.vi.md`: bản gốc tiếng Anh, ngay bên dưới mỗi đoạn là bản dịch trong khung trích dẫn |
| 3 | NotebookLM | Upload `export/NN-....vi.pdf` (song ngữ, có đủ sơ đồ) |
| 4 | NotebookLM | Ở khung **Sources**, chỉ tick chương đang học và GLOSSARY |
| 5 | NotebookLM Studio | Tạo Audio Overview, Quiz, Flashcards bằng prompt riêng của chương trong [PROMPTS.vi.md](./PROMPTS.vi.md) |
| 6 | Antigravity | Dán các câu trả lời sai hoặc chỗ chưa hiểu, rồi gõ: `ghi chú chương N`. Kết quả lưu vào `notes/NN.md` |

> Nếu chưa có file PDF (ví dụ do đổi máy), chạy lại lệnh:
> `node tools/export-pdf/export-pdf.mjs "01. Scaling"`

## Prompt ôn tập

Toàn bộ prompt (prompt chung và prompt riêng cho từng chương) nằm trong [PROMPTS.vi.md](./PROMPTS.vi.md).

