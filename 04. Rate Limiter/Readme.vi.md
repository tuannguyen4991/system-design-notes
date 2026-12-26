# Chapter 4: Design a Rate Limiter
> **Chương 4: Thiết kế rate limiter**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

This chapter explores the design and implementation of a rate limiter—a system component used to control traffic rates sent by clients or services. Rate limiters are crucial for preventing abuse, reducing costs, and ensuring the stability of server resources. Examples of their use include limiting posts, account creations, and reward claims.

> Chương này tìm hiểu cách thiết kế và triển khai một **rate limiter** (bộ giới hạn tần suất request) – thành phần hệ thống dùng để kiểm soát tốc độ lưu lượng mà client hoặc các service gửi tới. Rate limiter rất quan trọng để chống lạm dụng, giảm chi phí và giữ cho tài nguyên server ổn định. Ví dụ ứng dụng: giới hạn số bài đăng, số tài khoản được tạo, hay số lần nhận thưởng.

## Benefits of Rate Limiting
> **Lợi ích của rate limiting**

- **Preventing DoS Attacks:** Blocking excess calls to avoid resource starvation.
  > **Chống tấn công DoS** (Denial of Service – tấn công từ chối dịch vụ): chặn các lời gọi vượt mức để tránh cạn kiệt tài nguyên.
- **Cost Reduction:** Limiting unnecessary requests to reduce server expenses.
  > **Giảm chi phí:** hạn chế các request không cần thiết để giảm chi phí server.
- **Preventing Overloads:** Filtering out excessive requests to stabilize server performance.
  > **Chống quá tải:** lọc bớt request quá mức để giữ hiệu năng server ổn định.

## Step 1: Understanding the Problem
> **Bước 1: Hiểu bài toán**

### Key Features
> **Tính năng chính**

- Server-side API rate limiter.
  > Rate limiter cho API, đặt ở phía server.
- Support for multiple throttle rules.
  > Hỗ trợ nhiều quy tắc **throttle** (giới hạn/bóp lưu lượng) khác nhau.
- Handle large-scale systems in distributed environments.
  > Chịu được hệ thống quy mô lớn trong môi trường phân tán.
- Option for a standalone service or application-level code.
  > Có thể là một service độc lập hoặc code nằm ngay trong ứng dụng.
- Inform users when throttled.
  > Thông báo cho người dùng khi họ bị throttle.

> 💡 **ND:** Trong thực tế, khi request bị chặn, server thường trả về mã HTTP **429 Too Many Requests**, kèm các header như `X-Ratelimit-Limit`, `X-Ratelimit-Remaining`, `X-Ratelimit-Retry-After` để client biết còn bao nhiêu lượt và khi nào được thử lại. Đây là chi tiết interviewer hay hỏi.

### Requirements
> **Yêu cầu**

- Accurate request throttling.
  > Giới hạn request chính xác.
- Minimal latency.
  > Latency tối thiểu.
- Low memory usage.
  > Dùng ít bộ nhớ.
- Distributed capability.
  > Hoạt động được trong môi trường phân tán (nhiều server dùng chung).
- Clear exception handling.
  > Xử lý ngoại lệ rõ ràng.
- High fault tolerance.
  > Khả năng chịu lỗi cao.

## Step 2: High-Level Design
> **Bước 2: High-level design**

### Placement Options
> **Các lựa chọn vị trí đặt rate limiter**

<div style="margin-left:2rem">
    <img src="./images/rate_limiter_architecture.png"  alt="Rate Limiting Middleware Architecture" width="550">
</div>

1. **Client-Side Implementation:** Unreliable due to potential misuse.
   > **Đặt ở phía client:** không đáng tin cậy vì có thể bị lạm dụng (client dễ bị giả mạo).
2. **Server-Side Implementation:** Preferred for control and reliability.
   > **Đặt ở phía server:** được ưu tiên vì kiểm soát được và đáng tin cậy.
3. **Middleware (API Gateway):** A flexible option for integrated rate limiting.
   > **Middleware (API gateway):** phương án linh hoạt, rate limiting được tích hợp sẵn trong lớp trung gian (**API gateway** – cổng đứng trước các service).


### Guidelines for Placement
> **Hướng dẫn chọn vị trí đặt**

- Evaluate current tech stack and choose efficient options.
  > Đánh giá tech stack (bộ công nghệ) hiện tại và chọn phương án hiệu quả.
- Select appropriate algorithms based on business needs.
  > Chọn thuật toán phù hợp với nhu cầu nghiệp vụ.
- Use an API gateway if microservices are employed.
  > Dùng API gateway nếu hệ thống theo kiến trúc **microservices**.
- Opt for commercial solutions if resources are limited.
  > Chọn giải pháp thương mại có sẵn nếu nguồn lực (người, thời gian) hạn chế.

## Step 3: Rate Limiting Algorithms
> **Bước 3: Các thuật toán rate limiting**

### 1. Token Bucket
> **1. Token bucket** (xô token)

<div style="margin-left:2rem">
  <img src="./images/token-bucket.png"  alt="Token Bucket Algorithm" width="550">
</div>

- **Description:** Tokens are added to a bucket at a fixed rate; each request consumes a token.
  > **Mô tả:** token được thêm vào xô với tốc độ cố định; mỗi request tiêu tốn một token.
- **Parameters:** Bucket size and refill rate.
  > **Tham số:** kích thước xô (bucket size) và tốc độ nạp lại token (refill rate).
- **Pros:** Easy to implement, memory-efficient, supports traffic bursts.
  > **Ưu điểm:** dễ triển khai, tiết kiệm bộ nhớ, cho phép **burst** (lưu lượng tăng vọt trong thời gian ngắn).
- **Cons:** Requires careful parameter tuning.
  > **Nhược điểm:** cần tinh chỉnh tham số cẩn thận.



### 2. Leaking Bucket
> **2. Leaking bucket** (xô rò rỉ)

<div style="margin-left:2rem">
  <img src="./images/leaking-bucket.png"  alt="Leaking Bucket Algorithm" width="550">
</div>

- **Description:** Processes requests at a fixed rate using a FIFO queue.
  > **Mô tả:** xử lý request với tốc độ cố định, dùng hàng đợi **FIFO** (vào trước ra trước).
- **Pros:** Memory-efficient, stable outflow rate.
  > **Ưu điểm:** tiết kiệm bộ nhớ, tốc độ xử lý đầu ra ổn định.
- **Cons:** Traffic bursts may delay recent requests.
  > **Nhược điểm:** khi có burst, các request mới đến có thể bị trễ.
  

  Example: https://github.com/uber-go/ratelimit

  > Ví dụ (thư viện Go của Uber): https://github.com/uber-go/ratelimit



### 3. Fixed Window Counter
> **3. Fixed window counter** (bộ đếm theo cửa sổ thời gian cố định)

<div style="margin-left:2rem">
  <img src="./images/fixed-window-counter.png"  alt="Fixed Window Counter" width="550">
</div>

- **Description:** Divides time into fixed intervals and uses counters to limit requests.
  > **Mô tả:** chia thời gian thành các khoảng cố định (cửa sổ, ví dụ mỗi phút) và dùng bộ đếm để giới hạn số request trong mỗi khoảng.
- **Pros:** Simple, efficient for specific use cases.
  > **Ưu điểm:** đơn giản, hiệu quả với một số trường hợp sử dụng cụ thể.
- **Cons:** Traffic spikes at window edges can exceed limits.
  > **Nhược điểm:** lưu lượng tăng vọt ở ranh giới giữa hai cửa sổ có thể làm vượt giới hạn.

- Sudden burst of traffic at the edges of time windows
could cause more requests than allowed quota to go through.
  > Burst đột ngột ở ranh giới các cửa sổ thời gian có thể khiến số request lọt qua nhiều hơn hạn mức (quota) cho phép.

  <img src="./images/fixed-window-issue.png"  alt="Fixed Window Issue" width="550">


### 4. Sliding Window Log
> **4. Sliding window log** (nhật ký cửa sổ trượt)

<div style="margin-left:2rem">
  <img src="./images/sliding-window-log.png"  alt="Sliding Window Log" width="550">
</div>

- **Description:** Tracks timestamps to allow a rolling time window.
  > **Mô tả:** lưu timestamp của từng request để tính theo một cửa sổ thời gian trượt liên tục (luôn xét đúng N giây gần nhất).
- **Pros:** Accurate rate limiting.
  > **Ưu điểm:** giới hạn chính xác.
- **Cons:** High memory consumption.
  > **Nhược điểm:** tốn nhiều bộ nhớ.
  


### 5. Sliding Window Counter
> **5. Sliding window counter** (bộ đếm cửa sổ trượt)

<div style="margin-left:2rem">
  <img src="./images/sliding-window-counter.png"  alt="Fixed Window Counter" width="550">
</div>

- **Description:** Combines fixed window and sliding log methods for smoothing spikes.
  > **Mô tả:** kết hợp fixed window counter và sliding window log để làm mượt các đợt tăng vọt.
- **Pros:** Memory-efficient, handles traffic bursts.
  > **Ưu điểm:** tiết kiệm bộ nhớ, xử lý được burst.
- **Cons:** Approximation may not be perfectly strict.
  > **Nhược điểm:** là phép tính xấp xỉ nên không chặt chẽ tuyệt đối.
  

> 💡 **ND:** Công thức của sliding window counter: *số request trong cửa sổ hiện tại + số request trong cửa sổ trước × tỷ lệ phần cửa sổ trước còn nằm trong cửa sổ trượt*. Ví dụ trong sách: giới hạn 7 request/phút, phút trước có 5 request, phút này đã có 3 request, request mới đến ở mốc 30% của phút hiện tại → 3 + 5 × 70% = 6,5 (làm tròn xuống 6) < 7 → request được cho qua.



## High-Level Architecture
> **Kiến trúc tổng quan**

<div style="margin-left:2rem">
  <img src="./images/architecture.png" style="margin-left: 40px; margin-top: 40px; margin-bottom: 20px;" alt="Architecture" width="550">
</div>

- **Data Storage:** Use in-memory caching (e.g., Redis) for fast counter operations.
  > **Lưu trữ dữ liệu:** dùng cache trong bộ nhớ (ví dụ Redis) để thao tác với bộ đếm thật nhanh.
- **Steps:**
  > **Các bước:**
  1. Client sends request to middleware.
     > Client gửi request tới middleware (rate limiter).
  2. Middleware checks counters in Redis.
     > Middleware kiểm tra bộ đếm trong Redis.
  3. Request is processed or rejected based on limits.
     > Request được chuyển tiếp để xử lý hoặc bị từ chối, tùy theo giới hạn.


## Advanced Considerations
> **Các vấn đề nâng cao**

### Distributed Environments
> **Môi trường phân tán**

- **Challenges:** Race conditions, synchronization issues.
  > **Thách thức:** **race condition** (nhiều request cùng đọc/ghi một bộ đếm cùng lúc gây sai kết quả) và vấn đề đồng bộ dữ liệu giữa nhiều rate limiter.
- **Solutions:** Use locks, Lua scripts, or sorted sets in Redis. Employ centralized data stores for synchronization.
  > **Giải pháp:** dùng **lock** (khóa), **Lua script** hoặc **sorted set** trong Redis. Dùng một kho dữ liệu tập trung để đồng bộ.

> 💡 **ND:** Ví dụ race condition: bộ đếm đang là 3, hai request đến cùng lúc, cả hai cùng đọc được 3 rồi cùng ghi 4 – lẽ ra phải là 5. Lua script trong Redis chạy theo kiểu nguyên tử (atomic: đọc–kiểm tra–ghi trong một bước, không bị chen ngang) nên tránh được lỗi này mà không cần lock, vốn làm hệ thống chậm đi.

### Performance Optimizations
> **Tối ưu hiệu năng**

- Multi-data center setups for reduced latency.
  > Triển khai trên nhiều data center để giảm latency.
- Eventual consistency models for synchronization.
  > Dùng mô hình **eventual consistency** (nhất quán sau cùng – dữ liệu giữa các node có thể lệch tạm thời nhưng cuối cùng sẽ khớp) để đồng bộ.

### Monitoring
> **Giám sát**

- Regular analytics to ensure algorithm effectiveness and adjust rules as needed.
  > Phân tích số liệu thường xuyên để đảm bảo thuật toán hoạt động hiệu quả và điều chỉnh các quy tắc khi cần.
