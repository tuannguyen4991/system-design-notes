# Chapter 7: Design a Unique ID Generator in Distributed Systems
> **Chương 7: Thiết kế bộ sinh ID duy nhất trong hệ thống phân tán**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

This chapter addresses the challenge of designing a **unique ID generator** for distributed systems. Traditional auto-increment keys are unsuitable in distributed environments due to scalability and synchronization challenges. The focus is on creating unique, sortable, 64-bit numerical IDs that meet the following requirements:

> Chương này giải quyết bài toán thiết kế một **unique ID generator** (bộ sinh ID duy nhất) cho hệ thống phân tán. Khóa **auto-increment** (tự tăng) truyền thống của database không phù hợp trong môi trường phân tán vì khó mở rộng và khó đồng bộ. Trọng tâm là tạo ra các ID dạng số 64 bit, duy nhất, sắp xếp được, đáp ứng các yêu cầu sau:

- IDs must be **unique** and **ordered by date**.
  > ID phải **duy nhất** và **tăng dần theo thời gian**.
- IDs must fit within **64 bits**.
  > ID phải nằm gọn trong **64 bit**.
- The system should generate **over 10,000 IDs per second**.
  > Hệ thống phải sinh được **hơn 10.000 ID mỗi giây**.

---

## Step 1: Understanding the Problem
> **Bước 1: Hiểu bài toán**

### Basic Requirements
> **Yêu cầu cơ bản**

- IDs must be unique and numerical and should fit in 64 bits.
  > ID phải duy nhất, là số, và nằm gọn trong 64 bit.
- IDs increment with time but not strictly by `+1`.
  > ID tăng theo thời gian nhưng không nhất thiết tăng đúng `+1` mỗi lần.
- IDs should be sortable by date.
  > ID phải sắp xếp được theo thời gian.
- System must handle high throughput (10,000 IDs/sec).
  > Hệ thống phải chịu được **throughput** (thông lượng) cao: 10.000 ID/giây.

---

## Step 2: High-Level Design Options
> **Bước 2: Các phương án high-level design**

### 1. Multi-Master Replication
> **1. Multi-master replication** (nhiều database chính cùng sinh ID)

- **Approach:** Use database `auto_increment` with step increments (e.g., `+k` for k servers).
  > **Cách làm:** dùng `auto_increment` của database nhưng mỗi lần tăng một bước lớn hơn 1 (ví dụ tăng `+k` khi có k server).

    <p align="left">
    <img src="./images/multi-master.png"  alt="Multi Master" width="400">
    </p>

> 💡 **ND:** Ví dụ với k = 2: server 1 sinh 1, 3, 5, …; server 2 sinh 2, 4, 6, … Hai server không bao giờ sinh trùng ID mà không cần liên lạc với nhau.

- **Drawbacks:**
  > **Nhược điểm:**
  - Hard to scale across data centers.
    > Khó mở rộng khi có nhiều data center.
  - IDs do not always increase with time.
    > ID không phải lúc nào cũng tăng theo thời gian.
  - Scaling issues when servers are added/removed.
    > Gặp vấn đề khi thêm hoặc bớt server.

### 2. UUID (Universally Unique Identifier)
> **2. UUID** (định danh duy nhất toàn cục)

- **Approach:** 
  > **Cách làm:**
    - Generate 128-bit unique identifiers independently on each server using UUID.
      > Mỗi server tự sinh định danh duy nhất 128 bit bằng UUID.
    - UUIDs can be generated independently without coordination between servers
      > UUID có thể được sinh độc lập, không cần các server phối hợp với nhau.

        <p align="left">
        <img src="./images/uuid.png"  alt="UUID generator" width="600">
        </p>

> 💡 **ND:** Theo sách, xác suất trùng UUID cực thấp: phải sinh 1 tỷ UUID mỗi giây liên tục trong khoảng 100 năm thì xác suất có một cặp trùng mới đạt 50%.

- **Advantages:**
  > **Ưu điểm:**
  - No coordination needed between servers.
    > Không cần phối hợp giữa các server.
  - Scales easily with web servers.
    > Dễ mở rộng cùng với số web server.
- **Drawbacks:**
  > **Nhược điểm:**
  - Exceeds 64-bit requirement.
    > Vượt quá yêu cầu 64 bit (UUID dài 128 bit).
  - IDs are not sortable by time and may be non-numeric.
    > ID không sắp xếp được theo thời gian và có thể chứa ký tự không phải số.


### 3. Ticket Server
> **3. Ticket server** (server cấp số thứ tự)

- **Approach:** Use a centralized database server to increment and assign IDs.
  > **Cách làm:** dùng một database server tập trung để tăng bộ đếm và cấp ID cho các server khác.

    <p align="left">
    <img src="./images/ticket-server.png"  alt="UUID generator" width="500">
    </p>

- **Advantages:**
  > **Ưu điểm:**
  - Simple to implement for small-scale systems.
    > Dễ triển khai cho hệ thống quy mô nhỏ.
  - Generates numeric IDs.
    > Sinh ra ID dạng số.
- **Drawbacks:**
  > **Nhược điểm:**
  - Single point of failure.
    > Là **SPOF** (điểm lỗi duy nhất).
  - Synchronization challenges in multi-server setups.
    > Khó đồng bộ nếu dùng nhiều ticket server để tránh SPOF.

### 4. Twitter Snowflake Approach
> **4. Cách tiếp cận Twitter Snowflake**

- **Approach:** 
  > **Cách làm:**

    <div style="margin-left:3rem">
      <img src="./images/twitter-snowflake.png"  alt="Snowflake approach" width="500">
    </div>
    <div style="margin-left:3rem">
      <img src="./images/snowflake-id-breakdown.png"  alt="Snowflake ID breakdow" width="500">
    </div>

    - Divide IDs into sections to ensure uniqueness and scalability.
      > Chia 64 bit của ID thành nhiều phần (section) để đảm bảo tính duy nhất và khả năng mở rộng.
    - **Sign Bit (1 bit):** Always `0`, potentially distinguishing signed and unsigned numbers.
      > **Sign bit** (bit dấu, 1 bit): luôn là `0`, có thể dùng về sau để phân biệt số có dấu và không dấu.
    - **Timestamp (41 bits):** Milliseconds since a custom epoch (Twitter's default is `1288834974657`, equivalent to Nov 04, 2010, 01:42:54 UTC). Ensures IDs are time-ordered.
      > **Timestamp** (41 bit): số mili giây tính từ một mốc **epoch** tự chọn (mặc định của Twitter là `1288834974657`, tương ứng 01:42:54 UTC ngày 04/11/2010). Phần này đảm bảo ID tăng dần theo thời gian.
    - **Datacenter ID (5 bits):** Identifies up to `2^5 = 32` datacenters.
      > **Datacenter ID** (5 bit): định danh tối đa `2^5 = 32` data center.
    - **Machine ID (5 bits):** Identifies up to `2^5 = 32` machines within each datacenter.
      > **Machine ID** (5 bit): định danh tối đa `2^5 = 32` máy trong mỗi data center.
    - **Sequence Number (12 bits):** Tracks IDs generated on a machine within the same millisecond, supporting up to `2^12 = 4096` IDs per millisecond. The sequence resets to `0` every millisecond.
      > **Sequence number** (số thứ tự, 12 bit): đếm số ID mà một máy đã sinh trong cùng một mili giây, cho phép tối đa `2^12 = 4096` ID mỗi mili giây. Bộ đếm này quay về `0` sau mỗi mili giây.

> 💡 **ND:** Hai con số nên nhớ khi phỏng vấn: 41 bit timestamp đủ dùng khoảng **69 năm** kể từ mốc epoch (2^41 ms ≈ 69 năm); mỗi máy sinh được tối đa 4096 ID/ms, tức khoảng **4 triệu ID/giây**.



- **Advantages:**
  > **Ưu điểm:**
    - **Scalability:** Handles 10,000+ IDs per second across multiple servers.
      > **Khả năng mở rộng:** sinh được hơn 10.000 ID mỗi giây trên nhiều server.
    - **Time-Order:** Ensures IDs are sortable by time.
      > **Có thứ tự thời gian:** đảm bảo ID sắp xếp được theo thời gian.
    - **Decentralization:** No single point of failure.
      > **Phi tập trung:** không có SPOF.


## Step 4: Additional Considerations
> **Bước 4: Những điểm cần cân nhắc thêm**

### 1. Clock Synchronization
> **1. Đồng bộ đồng hồ**

- **Challenge:** ID generation assumes synchronized clocks across servers.
  > **Thách thức:** cách sinh ID này giả định đồng hồ của các server đã được đồng bộ với nhau.
- **Solution:** Use **Network Time Protocol (NTP)** to minimize drift.
  > **Giải pháp:** dùng **NTP** (Network Time Protocol – giao thức đồng bộ thời gian qua mạng) để giảm thiểu **clock drift** (độ lệch đồng hồ giữa các máy).

### 2. Section Length Tuning
> **2. Tinh chỉnh độ dài các phần**

- Adjust section sizes (e.g., fewer sequence bits, more timestamp bits) based on use case.
  > Điều chỉnh số bit của từng phần tùy trường hợp sử dụng (ví dụ bớt bit cho sequence number, thêm bit cho timestamp).

### 3. High Availability
> **3. Tính sẵn sàng cao**

- ID generators are mission-critical and must be fault-tolerant.
  > Bộ sinh ID là thành phần sống còn (mission-critical), nên phải có khả năng chịu lỗi.
- Consider redundancy and failover mechanisms.
  > Cân nhắc cơ chế dự phòng (redundancy) và **failover** (tự động chuyển sang thành phần dự phòng khi có sự cố).
