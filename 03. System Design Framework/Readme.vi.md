# Chapter 3: A Framework for System Design Interviews
> **Chương 3: Khung quy trình cho phỏng vấn system design**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

System design interviews are a key part of the hiring process, simulating real-life problem-solving scenarios. These interviews evaluate not just technical skills but also collaboration, communication, and the ability to handle ambiguous requirements.

> Phỏng vấn system design là một phần quan trọng trong quy trình tuyển dụng, mô phỏng các tình huống giải quyết vấn đề ngoài thực tế. Buổi phỏng vấn này không chỉ đánh giá kỹ năng kỹ thuật mà còn đánh giá khả năng phối hợp, giao tiếp, và cách xử lý những yêu cầu còn mơ hồ.

This chapter introduces a **4-step framework** for navigating system design interviews effectively.

> Chương này giới thiệu một **khung quy trình 4 bước** (4-step framework) giúp đi qua buổi phỏng vấn system design một cách hiệu quả.

---

## Step 1: Understand the Problem and Establish Design Scope
> **Bước 1: Hiểu bài toán và xác định phạm vi thiết kế**

### Key Objectives
> **Mục tiêu chính**

- Clarify requirements and assumptions.
  > Làm rõ các yêu cầu và giả định.
- Avoid jumping into solutions prematurely.
  > Tránh vội nhảy vào giải pháp quá sớm.
- Showcase critical thinking by asking good questions.
  > Thể hiện tư duy phản biện bằng cách đặt câu hỏi tốt.

### Approach
> **Cách tiếp cận**

- **Ask Clarifying Questions:**
  > **Đặt câu hỏi làm rõ:**
  - What are the most important features?
    > Những tính năng quan trọng nhất là gì?
  - What scale does the system need to handle?
    > Hệ thống cần chịu được quy mô bao nhiêu?
  - Are we building for web, mobile, or both?
    > Chúng ta làm cho web, mobile hay cả hai?
  - Are there existing technologies or constraints?
    > Có công nghệ sẵn có hoặc ràng buộc nào cần tuân theo không?

- **Document Assumptions:** Write assumptions on a whiteboard or paper for reference.
  > **Ghi lại các giả định:** viết các giả định lên bảng trắng hoặc giấy để tiện đối chiếu.

### Example
> **Ví dụ**

**Problem:** Design a news feed system.  

> **Đề bài:** Thiết kế hệ thống **news feed** (bảng tin hiển thị bài đăng của bạn bè, như Facebook).

**Questions:**
> **Câu hỏi:**

- Is it a mobile app, web app, or both?
  > Đây là ứng dụng mobile, web hay cả hai?
- How many friends can a user have?
  > Một người dùng có thể có tối đa bao nhiêu bạn bè?
- Should the feed include images and videos?
  > Feed có cần hiển thị ảnh và video không?
- Is the feed sorted by reverse chronological order?
  > Feed có được sắp xếp theo thứ tự thời gian đảo ngược (bài mới nhất lên đầu) không?

---

## Step 2: Propose High-Level Design and Get Buy-In
> **Bước 2: Đề xuất high-level design và lấy sự đồng thuận**

> 💡 **ND:** "Get buy-in" nghĩa là trình bày bản thiết kế tổng quan rồi hỏi interviewer xem họ có đồng ý với hướng đi này không, trước khi đi vào chi tiết. Câu hay dùng: *"Does this high-level design make sense to you before I go deeper?"*

### Key Objectives
> **Mục tiêu chính**

- Develop a high-level architecture.
  > Xây dựng kiến trúc tổng quan (**high-level design** – thiết kế ở mức khái quát, các thành phần chính và cách chúng kết nối).
- Collaborate with the interviewer to refine the design.
  > Phối hợp cùng interviewer để tinh chỉnh thiết kế.

### Approach
> **Cách tiếp cận**

- **Draft a Blueprint:**
  > **Phác thảo bản thiết kế:**
  - Use box diagrams for key components (e.g., clients, APIs, databases, caches, CDNs).
    > Dùng sơ đồ khối (box diagram) để thể hiện các thành phần chính (ví dụ client, **API**, database, cache, **CDN**).
  - Treat the interviewer as a teammate to refine the design.
    > Coi interviewer như một đồng đội để cùng tinh chỉnh thiết kế.

- **Perform Back-of-the-Envelope Calculations:**
  > **Thực hiện back-of-the-envelope estimation** (ước lượng nhanh):
  - Ensure the design can handle the scale constraints.
    > Đảm bảo thiết kế đáp ứng được các ràng buộc về quy mô.

- **Walk Through Use Cases:** Identify edge cases and validate design assumptions.
  > **Đi qua các trường hợp sử dụng:** xác định các **edge case** (trường hợp biên, hiếm gặp) và kiểm chứng các giả định thiết kế.

### Example
> **Ví dụ**

For a news feed system, divide the design into:

> Với hệ thống news feed, chia thiết kế thành:

1. **Feed Publishing Flow:** Writing posts into databases and populating friends' feeds.
   > **Luồng đăng bài (feed publishing):** ghi bài đăng vào database và đưa bài đó vào feed của bạn bè.
2. **Feed Retrieval Flow:** Aggregating and displaying friends' posts in reverse chronological order.
   > **Luồng lấy feed (feed retrieval):** tổng hợp và hiển thị bài đăng của bạn bè theo thứ tự thời gian đảo ngược.

---

## Step 3: Design Deep Dive
> **Bước 3: Đi sâu vào thiết kế (deep dive)**

### Key Objectives
> **Mục tiêu chính**

- Dive into critical components.
  > Đi sâu vào các thành phần then chốt.
- Showcase depth of understanding and adaptability.
  > Thể hiện chiều sâu hiểu biết và khả năng thích ứng.

### Approach
> **Cách tiếp cận**

- **Prioritize Key Components:** Focus on areas most relevant to the problem.
  > **Ưu tiên các thành phần chính:** tập trung vào những phần liên quan nhất tới bài toán.
- **Discuss Bottlenecks:** Identify potential performance issues and propose solutions.
  > **Thảo luận về bottleneck** (nút thắt cổ chai): xác định các vấn đề hiệu năng tiềm ẩn và đề xuất giải pháp.
- **Balance Detail:** Avoid over-engineering or unnecessary deep dives.
  > **Cân bằng mức độ chi tiết:** tránh **over-engineering** (thiết kế phức tạp quá mức cần thiết) hoặc đi sâu vào những chỗ không cần thiết.

### Example Topics
> **Ví dụ các chủ đề**

- **URL Shortener:** Focus on hash function design.
  > **URL Shortener** (rút gọn link): tập trung vào thiết kế **hash function** (hàm băm).
- **Chat System:** Explore latency reduction and online/offline status handling.
  > **Hệ thống chat:** tìm hiểu cách giảm latency và xử lý trạng thái online/offline.
- **News Feed System:** Examine feed publishing and retrieval processes.
  > **Hệ thống news feed:** phân tích quy trình đăng bài và lấy feed.

---

## Step 4: Wrap-Up
> **Bước 4: Tổng kết (wrap-up)**

### Key Objectives
> **Mục tiêu chính**

- Highlight areas for improvement.
  > Chỉ ra những điểm có thể cải thiện.
- Recap the design and discuss follow-ups.
  > Tóm tắt lại thiết kế và thảo luận các hướng mở rộng tiếp theo.

### Approach
> **Cách tiếp cận**

- **Identify Bottlenecks:** Discuss potential limitations and scaling strategies.
  > **Xác định bottleneck:** thảo luận các hạn chế tiềm ẩn và chiến lược mở rộng.
- **Summarize Design:** Recap major design decisions and trade-offs.
  > **Tóm tắt thiết kế:** nhắc lại các quyết định thiết kế quan trọng và các đánh đổi (trade-off).
- **Propose Enhancements:**
  > **Đề xuất cải tiến:**
  - How to scale from 1 million to 10 million users.
    > Làm thế nào để mở rộng từ 1 triệu lên 10 triệu người dùng.
  - Error handling for server failures or network issues.
    > Xử lý lỗi khi server gặp sự cố hoặc mạng có vấn đề.

---

## Best Practices
> **Những cách làm tốt nhất**

### Dos
> **Nên làm**

- **Ask Questions:** Clarify ambiguities before diving into solutions.
  > **Đặt câu hỏi:** làm rõ những điểm mơ hồ trước khi đi vào giải pháp.
- **Communicate:** Share your thought process with the interviewer.
  > **Giao tiếp:** chia sẻ luồng suy nghĩ của bạn với interviewer.
- **Iterate with the Interviewer:** Treat them as a collaborator.
  > **Cùng interviewer cải tiến dần:** coi họ là người cộng tác.
- **Show Flexibility:** Suggest alternative approaches and refine your design.
  > **Thể hiện sự linh hoạt:** đề xuất các phương án thay thế và tinh chỉnh thiết kế.
- **Focus on Critical Components:** Prioritize key parts of the system.
  > **Tập trung vào thành phần then chốt:** ưu tiên những phần quan trọng của hệ thống.

### Don’ts
> **Không nên làm**

- **Avoid Premature Solutions:** Don’t design before understanding the requirements.
  > **Tránh đưa giải pháp quá sớm:** đừng thiết kế khi chưa hiểu rõ yêu cầu.
- **Don’t Go Silent:** Communicate regularly during the process.
  > **Đừng im lặng:** trao đổi thường xuyên trong suốt quá trình.
- **Avoid Over-Engineering:** Focus on practical, scalable solutions.
  > **Tránh over-engineering:** tập trung vào giải pháp thực tế, có khả năng mở rộng.

---

## Time Management
> **Quản lý thời gian**

### Suggested Time Allocation (for 45-Minute Interviews):
> **Phân bổ thời gian gợi ý (cho buổi phỏng vấn 45 phút):**

1. **Understand Problem and Scope:** 3–10 minutes
   > **Hiểu bài toán và phạm vi:** 3–10 phút
2. **High-Level Design and Buy-In:** 10–15 minutes
   > **High-level design và lấy đồng thuận:** 10–15 phút
3. **Deep Dive:** 10–25 minutes
   > **Đi sâu vào thiết kế:** 10–25 phút
4. **Wrap-Up:** 3–5 minutes
   > **Tổng kết:** 3–5 phút
