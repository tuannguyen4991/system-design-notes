# Chapter 1: Scale from Zero to Millions of Users
> **Chương 1: Mở rộng hệ thống từ 0 lên hàng triệu người dùng**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

Scaling a system to support millions of users is a complex, iterative journey requiring refinement and optimization. This chapter outlines how to begin with a single server setup and scale the architecture step by step to handle millions of users.

> Mở rộng một hệ thống để phục vụ hàng triệu người dùng là một hành trình phức tạp, cần làm nhiều vòng: liên tục tinh chỉnh và tối ưu. Chương này trình bày cách bắt đầu từ một server duy nhất rồi **scaling** (mở rộng hệ thống) kiến trúc từng bước để chịu được hàng triệu người dùng.

---

## Section 1: Single Server Setup
> **Phần 1: Thiết lập một server duy nhất**

Initially, all components (web app, database, cache) run on a single server. 

> Ban đầu, mọi thành phần (web app, **database** – cơ sở dữ liệu, **cache** – bộ nhớ đệm) đều chạy trên cùng một **server** (máy chủ).

<div style="margin-left:3rem">
   <img src="./images/single-server.png" width="400" />
</div>

### Request Flow
> **Luồng xử lý request**

1. Users access the application via domain names (e.g., `api.mysite.com`), resolved to IP addresses using DNS.
   > Người dùng truy cập ứng dụng qua tên miền (ví dụ `api.mysite.com`). Tên miền được **DNS** (hệ thống phân giải tên miền) chuyển thành địa chỉ IP.
2. IP address of the web-server is returned to the browser or mobile app.
   > Địa chỉ IP của web server được trả về cho trình duyệt hoặc ứng dụng di động.
3. HTTP requests are sent to the web server, which returns HTML or JSON responses.
   > Các **request** (yêu cầu) HTTP được gửi tới web server, và server trả về **response** (phản hồi) dạng HTML hoặc JSON.

### Traffic Sources
> **Nguồn lưu lượng truy cập**

1. **Web Applications:** Use server-side languages (e.g., Python, Java) for business logic and client-side languages (e.g., JavaScript, HTML) for presentation.
   > **Ứng dụng web:** dùng ngôn ngữ phía server (ví dụ Python, Java) để xử lý business logic, và ngôn ngữ phía client (ví dụ JavaScript, HTML) để hiển thị giao diện.
2. **Mobile Applications:** Communicate with the web server using HTTP and JSON for lightweight data exchange.
   > **Ứng dụng di động:** giao tiếp với web server qua HTTP và dùng JSON để trao đổi dữ liệu vì định dạng này gọn nhẹ.

---

## Section 2: Database Separation
> **Phần 2: Tách riêng database**

As the user base grows, the database is moved to a dedicated server to allow independent scaling of web and database tiers.

> Khi lượng người dùng tăng lên, database được chuyển sang một server riêng. Nhờ đó tầng web (**web tier**) và tầng dữ liệu (**data tier**) có thể mở rộng độc lập với nhau.

<div style="margin-left:3rem">
   <img src="./images/database.png" width="400" />
</div>

### Database Choices
> **Lựa chọn database**

1. **Relational Databases (SQL):** Structured data stored in tables. Examples: MySQL, PostgreSQL.
   > **Relational database (SQL)** (cơ sở dữ liệu quan hệ): dữ liệu có cấu trúc, được lưu trong các bảng. Ví dụ: MySQL, PostgreSQL.
2. **Non-Relational Databases (NoSQL):** Suitable for unstructured data or low-latency requirements. Categories include:
   > **Non-relational database (NoSQL)** (cơ sở dữ liệu phi quan hệ): phù hợp với dữ liệu phi cấu trúc hoặc khi cần độ trễ thấp. Gồm các nhóm:
   - Key-Value Stores
   - Graph Databases
   - Column Stores
   - Document Stores

- Non-relational databases might be the right choice if:
   > Database phi quan hệ có thể là lựa chọn đúng nếu:
   - application requires super-low latency.
      > ứng dụng cần **latency** (độ trễ) cực thấp.
   - data is unstructured, or  there is no relational data.
      > dữ liệu phi cấu trúc, hoặc không có quan hệ giữa các dữ liệu.
   - only need to serialize and deserialize data (JSON, XML, YAML, etc.).
      > chỉ cần **serialize** và **deserialize** dữ liệu (JSON, XML, YAML, v.v.).
   - need to store a massive amount of data.
      > cần lưu trữ một lượng dữ liệu khổng lồ.

---

## Section 3: Vertical vs Horizontal Scaling
> **Phần 3: Vertical scaling và horizontal scaling**

### Vertical Scaling
> **Vertical scaling** (mở rộng theo chiều dọc, scale up)

- Adds more resources (CPU, RAM) to existing servers.
  > Thêm tài nguyên (CPU, RAM) cho server hiện có.
- Limited by hardware constraints and lacks redundancy.
  > Bị giới hạn bởi phần cứng và không có cơ chế dự phòng (**redundancy**).

### Horizontal Scaling
> **Horizontal scaling** (mở rộng theo chiều ngang, scale out)

- Adds more servers to the pool, making it more suitable for large-scale systems.
  > Thêm nhiều server vào nhóm server, phù hợp hơn với các hệ thống quy mô lớn.
- A load balancer is used to handle the request routing between the servers.
  > Cần một load balancer để điều phối request giữa các server.

---

## Section 4: Load Balancer
> **Phần 4: Load Balancer**

<div style="margin-left:3rem">
   <img src="./images/load-balancer.png" width="400" />
</div>

A **load balancer** distributes traffic among multiple servers. Benefits include:

> **Load balancer** (bộ cân bằng tải) phân phối lưu lượng truy cập cho nhiều server. Lợi ích gồm:

1. Redundancy: If a server goes offline, traffic is rerouted.
   > Dự phòng (redundancy): nếu một server ngừng hoạt động, lưu lượng sẽ được chuyển hướng.
   -  If server 1 goes offline, all the traffic will be routed to server 2.
      > Nếu server 1 ngừng hoạt động, toàn bộ lưu lượng sẽ được chuyển sang server 2.
2. Scalability: Easily add servers to handle traffic spikes.
   > Khả năng mở rộng (scalability): dễ dàng thêm server khi lưu lượng tăng đột biến.
   -  If the website traffic grows rapidly, subsequent servers can be added to handle the additional traffic.
      > Nếu lưu lượng truy cập website tăng nhanh, chỉ cần thêm server để gánh phần lưu lượng tăng thêm.

---

## Section 5: Database Replication
> **Phần 5: Database Replication** (sao chép dữ liệu giữa các database)

<div style="margin-left:3rem">
   <img src="./images/database-replication.png" width="400" />
</div>

### Master-Slave Model
> **Mô hình master-slave**

- **Master Database:** Handles write operations.
  > **Master database** (node chính): xử lý các thao tác ghi.
   - All the data-modifying commands like insert, delete, or update must be sent to the master database.
      > Mọi lệnh làm thay đổi dữ liệu như insert, delete, update đều phải gửi tới master database.
- **Slave Databases:** Handle read operations, improving performance and reliability.
  > **Slave database** (node phụ): xử lý các thao tác đọc, giúp cải thiện hiệu năng và độ tin cậy.
   - Since the ratio of reads to writes is higher is most applications; thus, the number of slave
databases in a system is usually larger than the number of master databases.
      > Vì ở hầu hết ứng dụng, số lượt đọc lớn hơn nhiều so với số lượt ghi, nên số lượng slave database trong hệ thống thường nhiều hơn số lượng master database.

> 💡 **ND:** Hiện nay các tài liệu và hệ thống (MySQL, PostgreSQL, Redis…) chuyển sang dùng cặp thuật ngữ **primary / replica** thay cho master / slave. Khi phỏng vấn nên dùng primary / replica.

### Benefits
> **Lợi ích**

1. Improved performance through parallel read operations.
   > Hiệu năng tốt hơn nhờ các thao tác đọc được xử lý song song.
2. High availability and data reliability through redundancy.
   > **High availability** (tính sẵn sàng cao) và độ tin cậy của dữ liệu nhờ có dự phòng.


### Failure Handling
> **Xử lý sự cố**

- If only one slave database is available and it goes offline, read operations will be directed
to the master database temporarily.
  > Nếu chỉ có một slave database và nó ngừng hoạt động, các thao tác đọc sẽ tạm thời được chuyển sang master database.
- In case multiple slave databases are available, read operations are
redirected to other healthy slave databases and a new server will replace the old one. 
  > Nếu có nhiều slave database, các thao tác đọc được chuyển sang những slave database còn hoạt động tốt, và một server mới sẽ thay thế server cũ.
-  If the master database goes offline, a slave database will be promoted to be the new
master.
   > Nếu master database ngừng hoạt động, một slave database sẽ được nâng cấp (promote) lên làm master mới.
- In production system the chosen slave database might not be up to date, hence data needs to be updated by running data
recovery scripts (methods like multi-masters and circular replication could help).
  > Trong hệ thống production, slave được chọn có thể chưa có dữ liệu mới nhất, nên cần chạy các script khôi phục dữ liệu để bổ sung phần còn thiếu (các phương pháp như **multi-master** và **circular replication** cũng có thể giúp xử lý vấn đề này).

---

## Section 6: Caching
> **Phần 6: Caching**

A **cache** stores frequently accessed data in memory to reduce database load. The cache tier is a temporary data store layer, much faster than the database. 

> **Cache** là nơi lưu dữ liệu hay được truy cập trong bộ nhớ (RAM) để giảm tải cho database. **Cache tier** (tầng cache) là một tầng lưu trữ dữ liệu tạm thời, nhanh hơn database rất nhiều.

<div style="margin-left:3rem">
   <img src="./images/cache.png" width="500" />
</div>

### Caching considerations
> **Những điểm cần cân nhắc khi dùng cache**

1. **Use case**: Consider using cache when data is read frequently but modified infrequently.
   > **Trường hợp sử dụng**: nên dùng cache khi dữ liệu được đọc thường xuyên nhưng ít khi bị thay đổi.
2. **Expiration Policies:** Once cached data is expired, it is removed from the cache. When there is no expiration policy, cached
data will be stored in the memory permanently.
   > **Expiration policy** (chính sách hết hạn): dữ liệu trong cache hết hạn sẽ bị xóa khỏi cache. Nếu không có expiration policy, dữ liệu sẽ nằm trong bộ nhớ mãi mãi.
3. **Consistency:** This means keeping the data store and the cache in sync. Inconsistency
can happen because data-modifying operations on the data store and cache are not in a single transaction. 
   > **Tính nhất quán:** nghĩa là giữ cho kho dữ liệu chính (data store) và cache luôn đồng bộ với nhau. Tình trạng không nhất quán có thể xảy ra vì thao tác thay đổi dữ liệu trên data store và trên cache không nằm trong cùng một **transaction** (giao dịch).
4. **Mitigating failures**: A single cache server represents a potential single point of failure, multiple
cache servers across different data centers are recommended to avoid SPOF.
   > **Giảm thiểu sự cố**: một cache server duy nhất là một **SPOF** (single point of failure – điểm lỗi duy nhất) tiềm ẩn. Nên dùng nhiều cache server đặt ở các data center khác nhau để tránh SPOF.
5. **Eviction Policies:**: Once the cache is full, items need to be evicted to free up memory. LRU is the most popular cache eviction policy.
   > **Eviction policy** (chính sách loại bỏ): khi cache đầy, cần loại bớt một số mục để giải phóng bộ nhớ. **LRU** (Least Recently Used – loại mục lâu nhất chưa được dùng) là eviction policy phổ biến nhất.

---

## Section 7: Content Delivery Network (CDN)
> **Phần 7: Content Delivery Network (CDN)** (mạng phân phối nội dung)

A **CDN** improves load times by caching static content (images, CSS, JavaScript) on geographically distributed servers.

> **CDN** giúp giảm thời gian tải trang bằng cách cache nội dung tĩnh (ảnh, CSS, JavaScript) trên các server đặt ở nhiều vị trí địa lý khác nhau.

<div style="margin-left:3rem">
   <img src="./images/cdn.png" width="400" />
</div>

### Workflow
> **Luồng xử lý**

1. User requests content from the nearest CDN server.
   > Người dùng yêu cầu nội dung từ CDN server gần nhất.
2. If unavailable, content is fetched from the origin server and cached.
   > Nếu CDN server chưa có nội dung đó, nó sẽ lấy từ **origin server** (máy chủ gốc) rồi lưu vào cache.


### CDN considerations
> **Những điểm cần cân nhắc khi dùng CDN**

1. **Cost:** CDNs are run by third-party providers which charge for data transfers in and out of the CDN.
   > **Chi phí:** CDN do bên thứ ba vận hành và họ tính phí theo lượng dữ liệu truyền vào và ra khỏi CDN.
2. **Cache Expiry:** The cache expiry time should neither be too long nor too short.
   > **Thời gian hết hạn cache:** không nên đặt quá dài cũng không nên quá ngắn.
3. **CDN fallback:** If there is a temporary CDN outage, clients should be able to detect the problem
and request resources from the origin.
   > **CDN fallback** (phương án dự phòng): nếu CDN tạm thời gặp sự cố, client cần phát hiện được vấn đề và chuyển sang lấy tài nguyên trực tiếp từ origin server.
4. **Invalidating files:** If files are updated the cache should be invalidated to point to the updated files.
   > **Invalidate file** (vô hiệu hóa file): khi file được cập nhật, cần invalidate cache để trỏ tới phiên bản file mới.

---

## Section 8: Stateless Web Tier
> **Phần 8: Stateless web tier** (tầng web không lưu trạng thái)

By moving session data to a shared datastore, web servers become stateless. This allows:

> Khi chuyển dữ liệu session sang một kho dữ liệu dùng chung, các web server trở thành **stateless** (không lưu trạng thái). Điều này giúp:

1. Easier horizontal scaling.
   > Horizontal scaling dễ dàng hơn.
2. Auto-scaling based on traffic.
   > **Auto-scaling** (tự động tăng/giảm số server) theo lưu lượng truy cập.

<div style="margin-left:3rem">
   <img src="./images/stateless.png" width="400" />
</div>

> 💡 **ND:** Ngược lại với stateless là **stateful**: server tự lưu session của người dùng, nên mọi request của cùng một người dùng phải luôn đi tới đúng server đó (sticky session). Điều này khiến việc thêm, bớt server trở nên khó khăn. Có thể so sánh với hình `statefull.png` trong thư mục `images/`.

---

## Section 9: Multi-Data Center Setup
> **Phần 9: Thiết lập nhiều data center**

Deploying across multiple data centers improves availability and reduces latency. Strategies include:

> Triển khai hệ thống trên nhiều **data center** (trung tâm dữ liệu) giúp tăng tính sẵn sàng và giảm độ trễ. Các chiến lược gồm:

<div style="margin-left:3rem">
   <img src="./images/data-center.png" width="400" />
</div>

1. **GeoDNS Routing:** Direct users to the nearest data center.
   > **Định tuyến bằng GeoDNS:** đưa người dùng tới data center gần nhất.
2. **Data Replication:** Synchronize data across centers to prevent inconsistencies.
   > **Data replication** (sao chép dữ liệu): đồng bộ dữ liệu giữa các data center để tránh tình trạng không nhất quán.

### Key considerations
> **Những điểm quan trọng cần cân nhắc**

- **Traffic redirection:** Effective tools are needed to direct traffic to the correct data center.
  > **Chuyển hướng lưu lượng:** cần có công cụ hiệu quả để đưa lưu lượng tới đúng data center.
- **Data synchronization:** A common strategy is to replicate data across multiple data centers. 
  > **Đồng bộ dữ liệu:** chiến lược phổ biến là sao chép (replicate) dữ liệu sang nhiều data center.
- **Test and deployment:**  Automated deployment tools are vital to keep services consistent through all the data centers.
  > **Kiểm thử và triển khai:** công cụ triển khai tự động là yếu tố sống còn để giữ cho các service nhất quán trên mọi data center.

---

## Section 10: Message Queue
> **Phần 10: Message Queue** (hàng đợi thông điệp)

A **message queue** is a durable component, stored in memory, that supports asynchronous
communication. It serves as a buffer and distributes asynchronous requests.

> **Message queue** là một thành phần bền vững (durable), được lưu trong bộ nhớ, hỗ trợ giao tiếp **bất đồng bộ** (asynchronous). Nó đóng vai trò như một bộ đệm và phân phối các request bất đồng bộ.

<div style="margin-left:3rem">
   <img src="./images//message-queue.png" width="500" />
</div>

- Input services, called producers/publishers, create messages, and publish them to a message queue.
  > Các service đầu vào, gọi là **producer/publisher**, tạo message và publish chúng vào message queue.
- Other services called consumers/subscribers, connect to the queue, and perform actions defined by the messages.
  > Các service khác, gọi là **consumer/subscriber**, kết nối tới queue và thực hiện các hành động được mô tả trong message.

---

## Section 11: Logging, Metrics, and Automation
> **Phần 11: Logging, metrics và tự động hóa**

<div style="margin-left:3rem">
   <img src="./images/logging.png" width="400" />
</div>

### Importance
> **Tầm quan trọng**

1. **Logging:** Tracks errors and system health.
   > **Logging** (ghi log): theo dõi lỗi và tình trạng sức khỏe của hệ thống.
2. **Metrics:** Provides insights into performance and user activity.
   > **Metrics** (số liệu đo lường): cung cấp góc nhìn về hiệu năng và hoạt động của người dùng.
3. **Automation:** Streamlines testing, deployment, and scaling.
   > **Tự động hóa (automation):** giúp việc kiểm thử, triển khai và mở rộng hệ thống diễn ra trơn tru.

---

## Section 12: Database Scaling
> **Phần 12: Mở rộng database**

### Vertical Scaling
> **Vertical scaling**

- Adds hardware resources but has physical and cost limitations.
  > Thêm tài nguyên phần cứng, nhưng bị giới hạn về mặt vật lý và chi phí.
- Has multiple drawbacks:
  > Có nhiều nhược điểm:
   -  Greater risk of single point of failures.
      > Rủi ro SPOF cao hơn.
   -  Overall cost of vertical scaling is high
      > Tổng chi phí của vertical scaling cao.

### Horizontal Scaling (Sharding)
> **Horizontal scaling (sharding)**

<div style="margin-left:3rem">
   <img src="./images/horizontal-scaling.png" width="400" />
</div>

- Divides data across multiple shards using keys (e.g., `user_id`).
  > Chia dữ liệu ra nhiều shard dựa trên key (ví dụ `user_id`).
   - Sharding separates large databases into smaller, more easily managed parts called shards.
      > **Sharding** (phân mảnh dữ liệu) chia một database lớn thành nhiều phần nhỏ hơn, dễ quản lý hơn, gọi là **shard**.
   - Each shard shares the same schema, though the actual data on each shard is unique to the shard.
      > Mọi shard dùng chung một **schema**, nhưng dữ liệu thực tế trên mỗi shard là riêng biệt, không trùng với shard khác.
-  Sharding key is critical when implementing a sharding strategy. When choosing a sharding key it is important to choose a key that can evenly distribute data.
   > **Sharding key** là yếu tố then chốt khi triển khai chiến lược sharding. Khi chọn sharding key, điều quan trọng là phải chọn key giúp phân bố dữ liệu đồng đều.

#### Challenges 
> **Thách thức**

1. **Resharding data:** Resharding data is needed when:
   > **Resharding** (chia lại dữ liệu): cần resharding khi:
   - Single shard could no longer hold more data due to rapid growth. 
      > Một shard không thể chứa thêm dữ liệu do lượng dữ liệu tăng quá nhanh.
   - Certain shards might experience shard exhaustion faster than others due to uneven data distribution.
      > Một số shard bị cạn dung lượng (shard exhaustion) nhanh hơn các shard khác do dữ liệu phân bố không đều.
   - Consistent Hashing is used to overcome these problems
      > **Consistent hashing** được dùng để khắc phục các vấn đề này.

2. **Celebrity problem:**  Excessive access to a specific shard could cause server overload.
   > **Celebrity problem** (vấn đề người nổi tiếng): một shard cụ thể bị truy cập quá nhiều có thể khiến server bị quá tải.
   - To solve this problem, we may need to allocate a shard for each celebrity.
      > Để giải quyết, có thể cần dành riêng một shard cho mỗi người nổi tiếng.

3. **Join and de-normalization:** Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards.
   > **Join và denormalization:** khi database đã được shard ra nhiều server, rất khó thực hiện phép **join** giữa các shard.
   -  A common workaround is to de-normalize the database so that queries can be performed in a single table.
      > Cách khắc phục phổ biến là **denormalization** (phi chuẩn hóa) database để truy vấn có thể thực hiện trên một bảng duy nhất.

---

## Conclusion
> **Kết luận**

### Key Takeaways
> **Ý chính cần nhớ**

1. Keep the web tier stateless.
   > Giữ cho web tier stateless.
2. Build redundancy at every tier.
   > Xây dựng cơ chế dự phòng ở mọi tầng.
3. Use caching and CDNs to optimize performance.
   > Dùng cache và CDN để tối ưu hiệu năng.
4. Scale the data tier with sharding.
   > Mở rộng data tier bằng sharding.
5. Decouple components for flexibility.
   > Tách rời (decouple) các thành phần để hệ thống linh hoạt hơn.

This chapter provides a solid foundation for building scalable systems that can handle millions of users.

> Chương này cung cấp nền tảng vững chắc để xây dựng các hệ thống có khả năng mở rộng, phục vụ được hàng triệu người dùng.
