# Chapter 2: Back-of-the-Envelope Estimation
> **Chương 2: Ước lượng nhanh (Back-of-the-Envelope Estimation)**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

Back-of-the-envelope estimation is a crucial skill in system design interviews. It involves making quick, rough calculations to assess system capacity or performance. According to Jeff Dean, Google Senior Fellow, these estimates help evaluate whether designs meet requirements through thought experiments and common performance benchmarks.

> **Back-of-the-envelope estimation** (ước lượng nhanh – tính nhẩm sơ bộ quy mô, tài nguyên hệ thống) là một kỹ năng quan trọng trong các buổi phỏng vấn system design. Kỹ năng này gồm việc tính toán nhanh, gần đúng để đánh giá năng lực đáp ứng hoặc hiệu năng của hệ thống. Theo Jeff Dean (Google Senior Fellow), các ước lượng này giúp kiểm tra xem thiết kế có đáp ứng yêu cầu hay không thông qua các thí nghiệm tư duy (thought experiments) và các mốc hiệu năng phổ biến.

This chapter covers key concepts, methodologies, and examples to build proficiency in scalability and estimation.

> Chương này trình bày các khái niệm chính, phương pháp và ví dụ thực tế để rèn luyện khả năng mở rộng (scalability) và kỹ năng ước lượng.

---

## Section 1: Key Concepts
> **Phần 1: Các khái niệm chính**

### Power of Two
> **Lũy thừa của 2 (Power of Two)**

Understanding data volume in terms of powers of two is fundamental:

> Hiểu dung lượng dữ liệu theo lũy thừa của 2 là kiến thức nền tảng:

<img src="./images/power-of-two.png" alt="power-of-two" width="500" />

This knowledge helps in performing accurate storage and bandwidth calculations.

> Kiến thức này giúp tính toán chính xác nhu cầu lưu trữ và **bandwidth** (băng thông).

> 💡 **ND:** Mẹo đổi nhanh trong phỏng vấn: `2^10 ≈ 10^3 = 1 KB`, `2^20 ≈ 10^6 = 1 MB`, `2^30 ≈ 10^9 = 1 GB`, `2^40 ≈ 10^12 = 1 TB`. Ngoài ra nhớ thêm mốc `1 ngày = 86.400 giây ≈ 10^5 giây` sẽ giúp nhẩm QPS rất nhanh.

---

### Latency Numbers Every Programmer Should Know
> **Các con số về latency mọi lập trình viên nên biết**

Latency numbers represent the time taken for various operations in computing systems. These provide insights into relative performance:

> Các con số về **latency** (độ trễ) biểu thị thời gian thực hiện những thao tác khác nhau trong hệ thống máy tính. Chúng giúp hình dung sự chênh lệch hiệu năng tương đối giữa các thao tác:

| Operation                | Latency (2020) |
|--------------------------|----------------|
| L1 Cache Access          | 0.5 ns         |
| L2 Cache Access          | 7 ns           |
| Main Memory Access       | 100 ns         |
| SSD Random Read          | 150 µs         |
| HDD Random Seek          | 10 ms          |
| Round-Trip in Data Center| 500 µs         |
| Inter-Region Data Center | 150 ms         |

> | Thao tác | Latency (2020) |
> |---|---|
> | Truy cập **L1 cache** (bộ nhớ đệm cấp 1 trên CPU) | 0.5 ns |
> | Truy cập **L2 cache** (bộ nhớ đệm cấp 2 trên CPU) | 7 ns |
> | Truy cập bộ nhớ chính (RAM) | 100 ns |
> | Đọc ngẫu nhiên trên SSD | 150 µs |
> | Tìm dữ liệu ngẫu nhiên trên HDD (**disk seek**) | 10 ms |
> | Khứ hồi (round-trip) trong cùng data center | 500 µs |
> | Truyền khứ hồi giữa các data center khác vùng (inter-region) | 150 ms |

**Key Insights:**
> **Nhận xét chính:**

- Memory is fast, disk is slow.
  > Bộ nhớ (RAM) nhanh, ổ đĩa chậm.
- Avoid disk seeks whenever possible.
  > Tránh **disk seek** (thao tác tìm vị trí dữ liệu trên ổ đĩa) bất cứ khi nào có thể.
- Compress data before transmitting over the internet to save bandwidth.
  > Nén dữ liệu trước khi truyền qua internet để tiết kiệm bandwidth.


---

### Availability Numbers
> **Các con số về tính sẵn sàng (Availability Numbers)**

High availability (HA) ensures minimal downtime. Availability is expressed in **nines**:

> **High availability (HA)** (tính sẵn sàng cao) đảm bảo **downtime** (thời gian hệ thống ngừng hoạt động) ở mức tối thiểu. Tính sẵn sàng thường được đo theo số **chữ số 9 (nines)**:

- **99% (Two Nines):** ~3.65 days/year of downtime
  > **99% (2 số 9):** downtime khoảng 3,65 ngày/năm.
- **99.9% (Three Nines):** ~8.8 hours/year of downtime
  > **99,9% (3 số 9):** downtime khoảng 8,8 giờ/năm.
- **99.99% (Four Nines):** ~52 minutes/year of downtime
  > **99,99% (4 số 9):** downtime khoảng 52 phút/năm.
- **99.999% (Five Nines):** ~5.3 minutes/year of downtime
  > **99,999% (5 số 9):** downtime khoảng 5,3 phút/năm.
- **99.9999% (Six Nines):** ~31.56 seconds/year of downtime
  > **99,9999% (6 số 9):** downtime khoảng 31,56 giây/năm.


Cloud providers like Amazon, Google, and Microsoft aim for SLAs (Service Level Agreements) of **99.9% or higher**.

> Các nhà cung cấp cloud như Amazon, Google và Microsoft thường đặt mục tiêu **SLA** (Service Level Agreement – cam kết mức chất lượng dịch vụ) từ **99,9% trở lên**.

> 💡 **ND:** Trong phỏng vấn thực tế, độ sẵn sàng tổng thể thường được tính theo tổ hợp các thành phần nối tiếp (nhân với nhau) hoặc song song (dự phòng). Mỗi khi thêm một chữ số 9, chi phí hạ tầng và độ phức tạp vận hành thường tăng theo cấp số nhân — đây là trade-off quan trọng cần nhắc tới.

---

## Section 2: Example Estimation - Twitter QPS and Storage Requirements
> **Phần 2: Ví dụ ước lượng – QPS và dung lượng lưu trữ cho Twitter**

### Assumptions
> **Các giả định**

- **300 million monthly active users (MAU).**
  > **300 triệu MAU** (Monthly Active Users – người dùng hoạt động hằng tháng).
- **50% daily active users (DAU).**
  > **50% DAU** (Daily Active Users – người dùng hoạt động hằng ngày).
- **Average tweets/user/day:** 2.
  > **Số tweet trung bình mỗi người dùng/ngày:** 2.
- **10% of tweets contain media.**
  > **10% số tweet có chứa media** (ảnh, video...).
- **Data retention:** 5 years.
  > **Thời gian lưu giữ dữ liệu (data retention):** 5 năm.

### Estimations
> **Ước lượng**

1. **Query Per Second (QPS):**
   > **Số truy vấn mỗi giây (QPS – Queries Per Second):**
   - DAU = \( 300M x 50\% = 150M \)
     > DAU = 300 triệu × 50% = 150 triệu người dùng.
   - Tweets QPS = \( 150M x 2 tweets / 24 hour / 3600 seconds = ~3500 )
     > QPS của tweet = 150 triệu × 2 tweet / 24 giờ / 3600 giây ≈ 3.500 QPS.
   - Peak QPS = \( 2 x 3500 = ~7000 \)
     > **Peak QPS** (số truy vấn mỗi giây ở mức đỉnh tải) = 2 × 3.500 ≈ 7.000 QPS.

2. **Media Storage:**
   > **Dung lượng lưu trữ media:**
   - **Tweet Size Components:**
     > **Các thành phần kích thước của một tweet:**
     - `tweet_id`: 64 bytes
     - `text`: 140 bytes
     - `media`: 1 MB
   - **Daily Media Storage:** \( 150M x 2 x 10\% x 1MB = 30TB per day \)
     > **Dung lượng media mỗi ngày:** 150 triệu × 2 × 10% × 1 MB = 30 TB/ngày.
   - **5-Year Storage:** \( 30TB x 365 x 5 = ~55PB \)
     > **Dung lượng lưu trữ trong 5 năm:** 30 TB × 365 × 5 ≈ 55 PB.

---

## Section 3: Tips for Effective Estimation
> **Phần 3: Mẹo ước lượng hiệu quả**

### 1. Rounding and Approximation
> **1. Làm tròn và xấp xỉ**

Precision is not critical; focus on the process. Simplify complex calculations using round numbers. For example:

> Độ chính xác tuyệt đối không quan trọng; hãy tập trung vào cách làm. Đơn giản hóa các phép tính phức tạp bằng cách làm tròn số. Ví dụ:

- \( 99987 / 9.1 \) can be approximated as \( 100,000 / 10 = 10,000 \).
  > `99.987 / 9,1` có thể làm tròn thành `100.000 / 10 = 10.000`.

### 2. Write Down Assumptions
> **2. Ghi rõ các giả định**

Document assumptions clearly for future reference.

> Ghi lại rõ ràng mọi giả định để tiện đối chiếu về sau.

### 3. Label Units
> **3. Ghi rõ đơn vị**

Avoid ambiguity by labeling units (e.g., `5 MB` instead of `5`).

> Tránh mơ hồ bằng cách luôn ghi kèm đơn vị (ví dụ `5 MB` thay vì chỉ viết `5`).

### 4. Common Estimation Scenarios
> **4. Các kịch bản ước lượng thường gặp**

- **QPS (Queries Per Second):** Measure traffic intensity.
  > **QPS:** đo cường độ lưu lượng truy cập.
- **Peak QPS:** Account for traffic spikes.
  > **Peak QPS:** tính đến các thời điểm lưu lượng tăng đột biến.
- **Storage Requirements:** Estimate total data needs.
  > **Yêu cầu lưu trữ:** ước lượng tổng dung lượng dữ liệu cần thiết.
- **Cache Requirements:** Evaluate memory requirements for caching.
  > **Yêu cầu cache:** đánh giá dung lượng bộ nhớ cần cho **cache** (bộ nhớ đệm).
- **Number of Servers:** Calculate hardware needs based on workload.
  > **Số lượng server:** tính toán nhu cầu phần cứng (máy chủ) dựa trên khối lượng công việc.
