# Prompt ôn tập NotebookLM theo từng chương

File này lưu sẵn prompt cho từng chương đã dịch. Nhờ vậy bạn có thể dịch trước nhiều chương, rồi lúc nào ôn thì mở đúng mục của chương đó ra copy.

- Mỗi khi dịch xong một chương, Antigravity sẽ tự thêm mục cho chương đó vào cuối file.
- Cách thiết lập notebook và vị trí các nút (biểu tượng bút chì ✏️ trong cột Studio): xem [NOTEBOOKLM.vi.md](./NOTEBOOKLM.vi.md).
- Ô "Đã ôn" ở mỗi chương là để bạn tự đánh dấu `[x]` khi đã làm xong.

## Mục lục

| # | Chương | Đã dịch |
|---|---|---|
| 1 | [Mở rộng hệ thống từ 0 lên hàng triệu người dùng](#ch01) | ✅ |
| 2 | [Ước lượng nhanh (Back-of-the-Envelope Estimation)](#ch02) | ✅ |
| 3 | [Khung quy trình cho phỏng vấn system design](#ch03) | ✅ |
| 4 | [Thiết kế rate limiter](#ch04) | ✅ |
| 5 | [Thiết kế consistent hashing](#ch05) | ✅ |
| 6 | [Thiết kế key-value store](#ch06) | ✅ |
| 7 | [Thiết kế bộ sinh ID duy nhất trong hệ thống phân tán](#ch07) | ✅ |

---

<a id="chung"></a>
## Prompt chung (dùng cho mọi chương)

**Trước khi tạo bất cứ thứ gì:** ở cột Sources, chỉ tick file glossary và PDF của chương đang ôn.

**Mock interview cơ bản** (dán vào Chat):
```text
Đóng vai interviewer. Hỏi tôi từng câu một về thiết kế trong chương này, chờ tôi trả lời,
chấm điểm 1–5 và chỉ ra điểm tôi bỏ sót trước khi hỏi câu tiếp theo.
```

**Ôn lại sau một thời gian** (dán vào Chat, dùng khi quay lại một chương đã học lâu):
```text
Tôi đã học chương này cách đây một thời gian. Hãy tóm tắt 5 ý quan trọng nhất trong 10 dòng,
rồi hỏi tôi 5 câu ngắn để kiểm tra xem tôi còn nhớ gì. Chờ tôi trả lời hết rồi mới chấm.
```

**Ôn nhiều chương cùng lúc** (tick nhiều chương):
```text
So sánh cách các chương đã học xử lý caching / sharding / replication. Lập bảng.
```

**Giải thích lại chỗ chưa hiểu** (dán vào Chat):
```text
Tôi chưa hiểu phần "<dán đoạn văn hoặc tên mục>". Giải thích lại đơn giản hơn,
cho một ví dụ thực tế ở công ty Việt Nam (Shopee, Tiki, Zalo…), và nêu 1 câu hỏi phỏng vấn hay gặp về phần này.
```

---

<a id="ch01"></a>
## Chương 1: Mở rộng hệ thống từ 0 lên hàng triệu người dùng

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `01-scaling.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về cách mở rộng một hệ thống từ 1 server lên hàng triệu người dùng.
Đi theo đúng thứ tự tiến hóa kiến trúc: tách database, load balancer, database replication, cache, CDN,
stateless web tier, nhiều data center, message queue, sharding. Với mỗi bước, nêu vấn đề nào khiến phải thêm
thành phần đó và trade-off của nó. Giữ thuật ngữ tiếng Anh. Dài khoảng 10–12 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, toàn bộ là câu hỏi tình huống. Ví dụ:
"Master database bị sập thì chuyện gì xảy ra?", "Traffic tăng 10 lần thì thành phần nào nghẽn trước?",
"Dữ liệu nào không nên cache?", "Chọn sharding key thế nào để tránh celebrity problem?".
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: một thành phần hoặc thuật ngữ (load balancer, replication, cache eviction, CDN, stateless,
GeoDNS, message queue, sharding, resharding, celebrity problem…). Mặt sau: nó giải quyết vấn đề gì
và 1 trade-off, viết bằng tiếng Việt trong 1–2 câu.
```

**Mock interview** (Chat):
```text
Đóng vai interviewer. Hệ thống của tôi hiện chạy trên 1 server với 1.000 người dùng.
Hãy tăng dần quy mô: 10 nghìn → 100 nghìn → 1 triệu → 10 triệu người dùng. Ở mỗi mốc, hỏi tôi
bottleneck là gì và tôi sẽ thêm thành phần nào. Chờ tôi trả lời, chấm điểm 1–5, chỉ ra chỗ tôi bỏ sót,
rồi mới sang mốc tiếp theo.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Khi nào cache làm dữ liệu bị không nhất quán với database? Có những cách xử lý nào?
2. Vì sao web tier cần stateless thì mới auto-scaling được? Session nên lưu ở đâu?
3. Khi chuyển master sang slave mà slave chưa có dữ liệu mới nhất thì xử lý thế nào?
4. Sharding làm phép join khó hơn ra sao? Denormalization đánh đổi điều gì?
```

---

<a id="ch02"></a>
## Chương 2: Ước lượng nhanh (Back-of-the-Envelope Estimation)

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `02-back-of-the-envelope-estimation.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về kỹ năng back-of-the-envelope estimation trong phỏng vấn system design.
Giữ thuật ngữ tiếng Anh. Tập trung vào cách nhớ nhanh lũy thừa của 2, so sánh latency RAM/SSD/HDD/mạng,
ý nghĩa các số 9 availability và những lỗi tính nhẩm ứng viên hay sai. Dài khoảng 10 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, ưu tiên bài tập tính nhẩm nhanh QPS, peak QPS,
dung lượng lưu trữ theo năm, đổi đơn vị KB/MB/GB/TB/PB và quy đổi downtime theo số 9 availability.
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: một mốc số cần nhớ (ví dụ 2^30, latency RAM so với SSD, downtime của 99.99%, công thức QPS)
hoặc một thuật ngữ tiếng Anh. Mặt sau: giá trị gần đúng và mẹo áp dụng khi phỏng vấn, bằng tiếng Việt (1–2 câu).
```

**Mock interview** (Chat):
```text
Đóng vai interviewer. Lần lượt ra cho tôi 3 bài tập ước lượng nhanh, tương tự ví dụ Twitter trong chương 2
(tính QPS, peak QPS và dung lượng lưu trữ 5 năm cho một hệ thống mới). Đưa từng bài một, chờ tôi tự tính,
rồi chấm cách làm, kiểm tra đơn vị và chỉ ra chỗ tôi làm tròn chưa hợp lý.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Vì sao trong ví dụ peak QPS lấy bằng 2 lần QPS trung bình? Khi nào nên dùng hệ số khác?
2. Ước lượng QPS và dung lượng lưu trữ ảnh trong 1 năm cho Instagram, giả định 500 triệu DAU,
   mỗi người đăng 1 ảnh 2 MB mỗi ngày. Chấm cách làm của tôi.
3. Hệ thống gồm 3 thành phần nối tiếp, mỗi thành phần có availability 99.9%. Availability tổng là bao nhiêu?
```

---

<a id="ch03"></a>
## Chương 3: Khung quy trình cho phỏng vấn system design

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `03-system-design-framework.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về khung quy trình 4 bước cho phỏng vấn system design: làm rõ yêu cầu,
high-level design và lấy buy-in, deep dive, wrap-up. Lấy ví dụ news feed để minh họa. Nhấn mạnh các lỗi
hay gặp: nhảy vào giải pháp quá sớm, im lặng, over-engineering, quản lý thời gian kém. Giữ thuật ngữ tiếng Anh.
Dài khoảng 8–10 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt về tình huống thực tế trong buổi phỏng vấn. Ví dụ: "Interviewer đưa đề rất mơ hồ,
việc đầu tiên nên làm là gì?", "Đã hết 30 phút mà chưa xong high-level design thì nên làm gì?",
"Phần nào nên deep dive cho đề URL shortener?". Không hỏi định nghĩa.
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: tên một bước, một mục Dos/Don'ts, hoặc một mốc thời gian. Mặt sau: nên làm gì ở bước đó,
câu hỏi mẫu nên đặt, và thời lượng gợi ý trong buổi phỏng vấn 45 phút, bằng tiếng Việt.
```

**Mock interview** (Chat):
```text
Đóng vai interviewer, cho tôi đề "Design a URL shortener". Tôi sẽ đi qua đúng 4 bước trong chương 3.
Sau mỗi bước, nhận xét tôi đã làm đúng framework chưa (đặt câu hỏi làm rõ đủ chưa, có lấy buy-in không,
có over-engineering không), bấm giờ theo phân bổ 45 phút, rồi mới cho tôi sang bước tiếp theo.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Liệt kê 8 câu hỏi làm rõ yêu cầu dùng được cho hầu hết đề system design, kèm lý do nên hỏi từng câu.
2. Ở bước wrap-up nên nói gì trong 3–5 phút để để lại ấn tượng tốt? Cho tôi một đoạn mẫu bằng tiếng Anh.
3. Nếu interviewer không đồng ý với high-level design của tôi thì nên phản ứng thế nào?
```

---

<a id="ch04"></a>
## Chương 4: Thiết kế rate limiter

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `04-rate-limiter.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về thiết kế rate limiter. So sánh 5 thuật toán: token bucket,
leaking bucket, fixed window counter, sliding window log, sliding window counter – mỗi thuật toán hoạt động
thế nào, ưu nhược điểm, khi nào nên chọn. Nói thêm về vị trí đặt rate limiter (client, server, API gateway),
dùng Redis để lưu bộ đếm, và vấn đề race condition khi chạy nhiều rate limiter. Giữ thuật ngữ tiếng Anh.
Dài khoảng 10–12 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, ưu tiên tình huống chọn thuật toán. Ví dụ:
"Cần cho phép burst ngắn nhưng giới hạn trung bình 100 request/phút thì chọn thuật toán nào?",
"Vì sao fixed window counter có thể cho lọt gấp đôi số request ở ranh giới cửa sổ?",
"Hai request cùng đọc bộ đếm trong Redis cùng lúc thì chuyện gì xảy ra?". Có 2 câu tính toán với sliding window counter.
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: tên một thuật toán, một khái niệm (throttle, burst, API gateway, race condition, Lua script,
eventual consistency, HTTP 429) hoặc một câu hỏi ngắn. Mặt sau: cách hoạt động hoặc ý nghĩa trong 1–2 câu
tiếng Việt, kèm 1 ưu điểm và 1 nhược điểm nếu là thuật toán.
```

**Mock interview** (Chat):
```text
Đóng vai interviewer, cho tôi đề "Design a rate limiter for an API" và đi đủ 4 bước của chương 3.
Bước 1: chờ tôi đặt câu hỏi làm rõ rồi mới trả lời yêu cầu. Bước 2: hỏi tôi đặt rate limiter ở đâu và chọn
thuật toán nào, vì sao. Bước 3: đào sâu vào trường hợp nhiều server chạy rate limiter cùng lúc (race condition,
đồng bộ). Bước 4: hỏi tôi sẽ cải thiện gì thêm. Sau mỗi bước chấm điểm 1–5 và chỉ ra chỗ tôi bỏ sót.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Vẽ (bằng chữ) diễn biến của token bucket với bucket size 4, refill 2 token/giây khi có 6 request đến cùng lúc.
2. Sliding window log tốn bộ nhớ đến mức nào nếu giới hạn 1.000 request/phút cho 10 triệu người dùng? Ước lượng giúp tôi.
3. Khi request bị chặn, client nên nhận lại gì (mã lỗi, header)? Client nên xử lý thế nào?
4. Rate limiter bị sập thì hệ thống nên cho qua hết (fail open) hay chặn hết (fail closed)? Trade-off là gì?
```

---

<a id="ch05"></a>
## Chương 5: Thiết kế consistent hashing

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `05-consistent-hashing.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về consistent hashing. Bắt đầu từ vấn đề của cách hash(key) % N khi thêm
hoặc bớt server, sau đó giải thích hash ring, cách tìm server theo chiều kim đồng hồ, chuyện gì xảy ra khi thêm
hoặc bớt server, và vì sao cần virtual node. Nhắc tới các hệ thống thực tế dùng kỹ thuật này (Dynamo, Cassandra,
Discord). Giữ thuật ngữ tiếng Anh. Dài khoảng 10 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, ưu tiên tình huống trên hash ring. Ví dụ:
"Ring có s0, s1, s2, s3; bớt s1 thì key nằm giữa s0 và s1 chuyển sang server nào?",
"Có 4 server và 1 triệu key, dùng hash(key) % N rồi tăng lên 5 server thì khoảng bao nhiêu key phải chuyển?
Nếu dùng consistent hashing thì sao?", "Tăng số virtual node có trade-off gì?".
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: một khái niệm (rehashing, hash space, hash ring, server lookup, virtual node, partition, hotspot,
k/n) hoặc một câu hỏi ngắn. Mặt sau: giải thích trong 1–2 câu tiếng Việt, kèm vấn đề mà khái niệm đó giải quyết.
```

**Mock interview** (Chat):
```text
Đóng vai interviewer. Tôi đang thiết kế một cluster cache gồm 10 server. Hãy hỏi tôi lần lượt:
(1) chia key cho các server thế nào, (2) vì sao không dùng hash(key) % N, (3) khi một server sập thì
key của nó đi đâu, (4) làm sao để tải chia đều khi các server có cấu hình khác nhau.
Chờ tôi trả lời từng câu, chấm điểm 1–5 và chỉ ra chỗ tôi bỏ sót trước khi hỏi câu tiếp theo.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Mô tả bằng chữ từng bước: ring có 3 server, thêm server thứ 4 thì phạm vi key nào bị ảnh hưởng và chuyển đi đâu?
2. Virtual node giúp xử lý chuyện server mạnh, server yếu (cấu hình khác nhau) thế nào?
3. Vì sao sách nói trung bình chỉ k/n key phải chuyển? Chứng minh trực quan giúp tôi.
4. Consistent hashing liên quan gì tới vấn đề resharding và celebrity problem ở chương 1?
```

---

<a id="ch06"></a>
## Chương 6: Thiết kế key-value store

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `06-key-value-store.vi.pdf` (nên tick thêm `05-consistent-hashing.vi.pdf` vì chương này dùng lại consistent hashing)
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

> Chương này dài và nhiều khái niệm. Nên tạo 2 Audio Overview: phần 1 (CAP, partitioning, replication, quorum) và phần 2 (vector clock, xử lý sự cố, Merkle tree, luồng ghi/đọc).

**Audio Overview – phần 1** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về nửa đầu chương key-value store: định lý CAP và vì sao hệ thống CA
không tồn tại trong thực tế, ví dụ n1/n2/n3 khi có network partition, chia dữ liệu bằng consistent hashing,
replication lên N server, và quorum consensus với N, W, R (vì sao W + R > N cho strong consistency,
cấu hình nào tối ưu đọc, cấu hình nào tối ưu ghi). Giữ thuật ngữ tiếng Anh. Dài khoảng 10–12 phút.
```

**Audio Overview – phần 2** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về nửa sau chương key-value store: vector clock và cách phát hiện xung đột,
gossip protocol, sloppy quorum, hinted handoff, Merkle tree để đồng bộ replica, luồng ghi (commit log, memory cache,
SSTable) và luồng đọc (Bloom filter). Với mỗi kỹ thuật nêu nó giải quyết sự cố nào. Giữ thuật ngữ tiếng Anh.
Dài khoảng 12 phút.
```

**Quiz** (Studio → ✏️):
```text
12 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó, ưu tiên tình huống. Ví dụ:
"N = 3, muốn đọc nhanh nhất mà vẫn strong consistency thì chọn W, R bao nhiêu?",
"Vector clock D([Sx,2],[Sy,1]) và D([Sx,2],[Sz,1]) có xung đột không?",
"Node A báo node B đã sập, có nên đánh dấu B offline ngay không?",
"Một replica sập vĩnh viễn rồi thay bằng node mới, đồng bộ dữ liệu thế nào cho nhanh?",
"Ứng dụng ngân hàng nên chọn CP hay AP?".
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: một khái niệm (CAP, CP/AP, quorum N/W/R, strong/weak/eventual consistency, vector clock, sibling,
gossip protocol, heartbeat, sloppy quorum, hinted handoff, Merkle tree, commit log, SSTable, Bloom filter,
coordinator). Mặt sau: nó giải quyết vấn đề gì và hoạt động thế nào, 1–2 câu tiếng Việt.
```

**Mock interview** (Chat):
```text
Đóng vai interviewer, cho tôi đề "Design a distributed key-value store" và đi đủ 4 bước của chương 3.
Ở bước deep dive, hỏi lần lượt: chia dữ liệu thế nào, replicate thế nào, chọn N/W/R ra sao, xử lý xung đột
khi hai client ghi cùng lúc, phát hiện node sập, xử lý sự cố tạm thời và vĩnh viễn. Hỏi từng câu, chờ tôi trả lời,
chấm điểm 1–5 và chỉ ra chỗ tôi bỏ sót trước khi hỏi câu tiếp theo.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Vì sao "hệ thống CA không tồn tại trong thực tế"? Cho ví dụ cụ thể với 3 node.
2. Diễn giải từng bước ví dụ vector clock D1 → D5 trong sách. Khi nào client phải tự gộp dữ liệu?
3. Sloppy quorum và hinted handoff phối hợp với nhau thế nào khi một node sập 10 phút rồi sống lại?
4. Merkle tree giúp giảm lượng dữ liệu phải truyền khi đồng bộ như thế nào? Ví dụ với 1 tỷ key.
5. Vì sao luồng ghi kiểu commit log + memory cache + SSTable lại ghi nhanh hơn update trực tiếp trên ổ đĩa?
```

---

<a id="ch07"></a>
## Chương 7: Thiết kế bộ sinh ID duy nhất trong hệ thống phân tán

- **Nguồn cần tick:** `glossary-den-chuong-NN.vi.md` và `07-unique-id-generator.vi.pdf`
- **Đã ôn:** [ ] Audio · [ ] Quiz · [ ] Flashcards · [ ] Mock interview · [ ] Câu hỏi đào sâu

**Audio Overview** (Studio → ✏️):
```text
Hai host thảo luận bằng tiếng Việt về cách sinh ID duy nhất trong hệ thống phân tán. So sánh 4 phương án:
multi-master replication, UUID, ticket server, Twitter Snowflake – mỗi phương án có đáp ứng yêu cầu 64 bit,
tăng theo thời gian, 10.000 ID/giây hay không. Giải thích kỹ cấu trúc 64 bit của Snowflake và vấn đề đồng bộ
đồng hồ (NTP). Giữ thuật ngữ tiếng Anh. Dài khoảng 8–10 phút.
```

**Quiz** (Studio → ✏️):
```text
10 câu trắc nghiệm tiếng Việt, độ khó trung bình đến khó. Có câu tình huống chọn phương án
("Cần ID ngắn 64 bit, sắp xếp theo thời gian, nhiều data center thì chọn gì?"), câu tính toán với Snowflake
("Mỗi máy sinh tối đa bao nhiêu ID mỗi giây?", "41 bit timestamp dùng được bao nhiêu năm?",
"Tối đa bao nhiêu máy trên toàn hệ thống?") và câu về rủi ro khi đồng hồ server bị lệch.
```

**Flashcards** (Studio → ✏️):
```text
Mặt trước: tên một phương án (multi-master, UUID, ticket server, Snowflake), một phần của Snowflake ID
(sign bit, timestamp, datacenter ID, machine ID, sequence number) hoặc một khái niệm (epoch, NTP, clock drift).
Mặt sau: số bit hoặc cách hoạt động, kèm 1 ưu điểm và 1 nhược điểm nếu là phương án, bằng tiếng Việt (1–2 câu).
```

**Mock interview** (Chat):
```text
Đóng vai interviewer, cho tôi đề "Design a unique ID generator in distributed systems". Bắt đầu bằng việc chờ tôi
đặt câu hỏi làm rõ yêu cầu. Sau đó hỏi tôi lần lượt: vì sao không dùng auto-increment, đánh giá từng phương án
multi-master/UUID/ticket server, rồi thiết kế chi tiết Snowflake (chia bit thế nào, vì sao). Cuối cùng hỏi
về đồng bộ đồng hồ và high availability. Chấm điểm 1–5 sau mỗi câu và chỉ ra chỗ tôi bỏ sót.
```

**Câu hỏi đào sâu** (Chat, hỏi từng câu):
```text
1. Nếu một máy sinh hơn 4096 ID trong cùng một mili giây thì Snowflake xử lý thế nào?
2. Đồng hồ của một server bị chỉnh lùi lại vài giây (clock going backwards) thì có thể sinh ID trùng không? Nên xử lý ra sao?
3. Hệ thống chỉ có 1 data center nhưng cần 1.000 máy sinh ID thì nên chia lại các phần bit thế nào?
4. ID tăng dần theo thời gian có lợi gì khi dùng làm khóa chính trong database (ví dụ index B-tree)?
```
