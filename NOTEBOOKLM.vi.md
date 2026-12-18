# Học cùng NotebookLM

Antigravity làm tài liệu (dịch, xuất PDF, ghi chú). NotebookLM dùng để học (hỏi đáp, quiz, flashcard, podcast).

## Thiết lập một lần

1. Mở https://notebooklm.google.com, tạo notebook tên **System Design Interview**.
2. **Settings → Output language → Tiếng Việt.**
3. **Add source** → upload file [GLOSSARY.vi.md](./GLOSSARY.vi.md) làm nguồn đầu tiên.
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
| 5 | NotebookLM Studio | Tạo Audio Overview, Quiz, Flashcards (prompt mẫu bên dưới) |
| 6 | Antigravity | Dán các câu trả lời sai hoặc chỗ chưa hiểu, rồi gõ: `ghi chú chương N`. Kết quả lưu vào `notes/NN.md` |

> Nếu chưa có file PDF (ví dụ do đổi máy), chạy lại lệnh:
> `node tools/export-pdf/export-pdf.mjs "01. Scaling"`

## Prompt mẫu

**Audio Overview** (Studio → Audio Overview → Customize):
```text
Hai host thảo luận bằng tiếng Việt về chương này như đang chuẩn bị phỏng vấn system design.
Giữ thuật ngữ tiếng Anh. Tập trung vào trade-off và những lỗi ứng viên hay mắc. Dài khoảng 10 phút.
```

**Quiz** (Studio → Quiz → Customize):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, ưu tiên câu hỏi tình huống
("Nếu traffic tăng 10 lần thì thành phần nào nghẽn trước?") thay vì hỏi định nghĩa.
```

**Flashcards** (Studio → Flashcards → Customize):
```text
Mặt trước: thuật ngữ tiếng Anh hoặc một câu hỏi ngắn. Mặt sau: giải thích tiếng Việt trong 1–2 câu, kèm 1 trade-off.
```

**Mock interview** (dán vào chat):
```text
Đóng vai interviewer. Hỏi tôi từng câu một về thiết kế trong chương này, chờ tôi trả lời,
chấm điểm 1–5 và chỉ ra điểm tôi bỏ sót trước khi hỏi câu tiếp theo.
```

**Ôn tập nhiều chương** (tick nhiều chương cùng lúc):
```text
So sánh cách các chương đã học xử lý caching / sharding / replication. Lập bảng.
```
