# Chapter 6: Design a Key-Value Store
> **Chương 6: Thiết kế key-value store**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

A **key-value store** is a type of non-relational database where data is stored as key-value pairs. Each key is unique, and values are accessed using these keys. This chapter details how to design a scalable, high-availability distributed key-value store that supports operations like:

> **Key-value store** (kho lưu trữ dạng key–value) là một loại database phi quan hệ, trong đó dữ liệu được lưu thành các cặp key–value. Mỗi key là duy nhất, và value được truy cập thông qua key. Chương này trình bày chi tiết cách thiết kế một key-value store phân tán, có khả năng mở rộng và tính sẵn sàng cao, hỗ trợ các thao tác như:

- `put(key, value)` for inserting data.
  > `put(key, value)` để ghi dữ liệu.
- `get(key)` for retrieving data.
  > `get(key)` để đọc dữ liệu.

### Characteristics of the Design
> **Đặc điểm của thiết kế**

- Small key-value pairs (<10 KB).
  > Các cặp key–value có kích thước nhỏ (<10 KB).
- Supports big data with high availability and scalability.
  > Lưu được lượng dữ liệu lớn, với tính sẵn sàng cao và khả năng mở rộng.
- Automatic scaling and tunable consistency.
  > Tự động mở rộng, và mức độ nhất quán có thể điều chỉnh được (tunable consistency).
- Low latency.
  > Latency thấp.

---

## Single Server Key-Value Store
> **Key-value store trên một server**

### Implementation
> **Cách triển khai**

- Use a **hash table** to store key-value pairs in memory.
  > Dùng **hash table** (bảng băm) để lưu các cặp key–value trong bộ nhớ.
- Optimizations:
  > Các cách tối ưu:
  - Data compression.
    > Nén dữ liệu.
  - Storing less frequently accessed data on disk.
    > Lưu dữ liệu ít được truy cập xuống ổ đĩa.

### Limitation
> **Hạn chế**

A single server's memory is limited, requiring a **distributed approach** for scalability.

> Bộ nhớ của một server có giới hạn, nên muốn mở rộng thì cần **cách tiếp cận phân tán** (distributed approach).

---

## Distributed Key-Value Store
> **Key-value store phân tán**

A **distributed key-value store** partitions data across multiple servers and must address trade-offs outlined by the **CAP theorem**.

> **Key-value store phân tán** chia dữ liệu ra nhiều server và phải giải quyết các trade-off được nêu trong **CAP theorem** (định lý CAP).

### CAP Theorem
> **Định lý CAP**

1. **Consistency:** All clients see the same data simultaneously.
   > **Consistency** (tính nhất quán): mọi client đều thấy cùng một dữ liệu tại cùng một thời điểm.
2. **Availability:** The system responds to every request, even if some nodes are down.
   > **Availability** (tính sẵn sàng): hệ thống phản hồi mọi request, kể cả khi một số node bị sập.
3. **Partition Tolerance:** The system continues to operate despite network partitions.
   > **Partition tolerance** (khả năng chịu phân vùng mạng): hệ thống vẫn tiếp tục hoạt động dù xảy ra **network partition** (mạng bị đứt khiến các node không liên lạc được với nhau).

**Trade-off:** According to CAP theorem only two of the three guarantees can be achieved.

> **Trade-off:** theo định lý CAP, chỉ có thể đạt được hai trong ba đảm bảo trên.

<p align="center">
  <img src="./images/cap.png" alt="CAP" width="400">
</p>

#### System Types:
> **Các loại hệ thống:**

- **CP Systems:** Consistency and partition tolerance while sacrificing availability (e.g., banking systems).
  > **Hệ thống CP:** đảm bảo consistency và partition tolerance, hy sinh availability (ví dụ hệ thống ngân hàng).
- **AP Systems:** Availability and partition tolerance while sacrificing consistency (e.g., eventual consistency).
  > **Hệ thống AP:** đảm bảo availability và partition tolerance, hy sinh consistency (ví dụ các hệ thống dùng eventual consistency).
- **CA Systems:** Consistency and Availability while sacrificing partition tolerance.
  > **Hệ thống CA:** đảm bảo consistency và availability, hy sinh partition tolerance.

    **Since network failure is unavoidable, a distributed system must tolerate network partition. Thus, a CA system cannot exist in real-world applications.**

    > **Vì lỗi mạng là không thể tránh khỏi, một hệ thống phân tán bắt buộc phải chịu được network partition. Do đó, hệ thống CA không thể tồn tại trong thực tế.**

    In a distributed system, partitions are inevitable. When a partition occurs, we must choose between consistency and availability. For example, if node n3 goes down, 
    any data written to nodes n1 or n2 cannot be propagated to n3. Conversely, if data is written to n3 but not yet propagated to n1 and n2, nodes n1 and n2 will have stale data.

    > Trong hệ thống phân tán, partition là điều chắc chắn xảy ra. Khi có partition, ta phải chọn giữa consistency và availability. Ví dụ, nếu node n3 bị sập, mọi dữ liệu ghi vào n1 hoặc n2 không thể lan truyền tới n3. Ngược lại, nếu dữ liệu được ghi vào n3 nhưng chưa kịp lan truyền tới n1 và n2, thì n1 và n2 sẽ giữ dữ liệu cũ (**stale data**).

    <p align="center">
    <img src="./images/server-down.png"  alt="Server down" width="400">
    </p>
    
- If we choose CP system, we must block all write operations to n1 and n2 to avoid data inconsistency.
  > Nếu chọn hệ thống CP, ta phải chặn mọi thao tác ghi vào n1 và n2 để tránh dữ liệu không nhất quán.
- If we choose AP system, the system keeps accepting reads, even though it might return stale data. 
For writes, n1 and n2 keep accepting writes,
and data will be synced to n3 when the network partition is resolved.
  > Nếu chọn hệ thống AP, hệ thống vẫn tiếp tục nhận các thao tác đọc, dù có thể trả về dữ liệu cũ. Với thao tác ghi, n1 và n2 vẫn tiếp tục nhận ghi, và dữ liệu sẽ được đồng bộ sang n3 khi network partition được khắc phục.

---

## System Components
> **Các thành phần của hệ thống**

### 1. Data Partitioning
> **1. Phân vùng dữ liệu (data partitioning)**

- **Technique:** Consistent Hashing is used to distribute data across multiple servers evenly.
  > **Kỹ thuật:** dùng **consistent hashing** để phân phối dữ liệu đều lên nhiều server.
- **Advantages:**
  > **Ưu điểm:**
  - Automatic scaling with server addition/removal.
    > Tự động mở rộng khi thêm hoặc bớt server.
  - Heterogeneity through virtual nodes. The number of virtual nodes for a server is proportional to the server capacity.
    > Hỗ trợ server có cấu hình khác nhau (heterogeneity) nhờ **virtual node**: số virtual node của mỗi server tỷ lệ với năng lực của server đó.

### 2. Data Replication
> **2. Sao chép dữ liệu (data replication)**

- Replicate data across `N` servers for high availability.
  > Sao chép (replicate) dữ liệu lên `N` server để đạt tính sẵn sàng cao.
- The N servers are chosen by walking clockwise from the server position and choose the first N servers on the ring to store data copies.Place replicas in distinct data centers to improve reliability in case of virtual nodes.
  > N server được chọn bằng cách đi theo chiều kim đồng hồ từ vị trí của key trên ring và lấy N server đầu tiên gặp được để lưu các bản sao. Đặt các replica ở những data center khác nhau để tăng độ tin cậy, nhất là khi dùng virtual node (vì N node ảo đầu tiên có thể thuộc cùng một server vật lý).

    <p align="center">
    <img src="./images/data-replication.png" alt="Data replication" width="300">
    </p>

### 3. Consistency
> **3. Tính nhất quán**

Since data is replicated at multiple nodes, it must be synchronized across replicas.

> Vì dữ liệu được sao chép trên nhiều node, nên phải được đồng bộ giữa các replica.

- **Quorum Consensus:**
  > **Quorum consensus** (đồng thuận theo số đông):
  - `N`: Total replicas.
    > `N`: tổng số replica.
  - `W`: Write quorum size. For a write to be considered successful, write must be acknowledged from W replicas.
    > `W`: kích thước write quorum. Một thao tác ghi chỉ được coi là thành công khi nhận được xác nhận từ W replica.
  - `R`: Read quorum size. For a read to be considered as successful, read must wait for responses from at least R replicas.
    > `R`: kích thước read quorum. Một thao tác đọc chỉ được coi là thành công khi đã nhận phản hồi từ ít nhất R replica.
  - **Rule:** `W + R > N` ensures strong consistency.
    > **Quy tắc:** `W + R > N` đảm bảo **strong consistency** (nhất quán mạnh).
  - The configuration of W, R and N is a typical tradeoff between latency and consistency. 
    > Cách cấu hình W, R và N là một trade-off điển hình giữa latency và tính nhất quán.

    <p align="center">
    <img src="./images/quorum-consensus.png"   alt="Quorum consensus" width="400">
    </p>
    
    - If R = 1 and W = N, the system is optimized for a fast read.
      > Nếu R = 1 và W = N, hệ thống được tối ưu cho đọc nhanh.
    - If W = 1 and R = N, the system is optimized for fast write.
      > Nếu W = 1 và R = N, hệ thống được tối ưu cho ghi nhanh.
    - If W + R > N, strong consistency is guaranteed (Usually N = 3, W = R = 2).
      > Nếu W + R > N, strong consistency được đảm bảo (thường dùng N = 3, W = R = 2).
    - If W + R <= N, strong consistency is not guaranteed.
      > Nếu W + R <= N, strong consistency không được đảm bảo.

> 💡 **ND:** Trực giác của `W + R > N`: với N = 3, W = 2, R = 2, tập 2 node đã ghi và tập 2 node được đọc chắc chắn có ít nhất 1 node chung, nên lần đọc luôn gặp được bản ghi mới nhất.

- **Models**:
  > **Các mô hình nhất quán:**
  - **Strong Consistency:** A read operation returns a value corresponding to the result of the most updated write data item.
    > **Strong consistency:** thao tác đọc luôn trả về giá trị của lần ghi mới nhất.
  - **Weak Consistency:** Subsequent read operations may not see the most updated value.
    > **Weak consistency** (nhất quán yếu): các lần đọc sau có thể không thấy giá trị mới nhất.
  - **Eventual Consistency:** Given enough time, all updates are propagated, and all replicas are consisten
    > **Eventual consistency:** sau một khoảng thời gian đủ lâu, mọi cập nhật đều được lan truyền và tất cả replica trở nên nhất quán.


### 4. Inconsistency Resolution
> **4. Giải quyết tình trạng không nhất quán**

Replication gives high availability but causes inconsistencies among replicas. Versioning and
vector locks are used to solve inconsistency problems.

> Replication mang lại tính sẵn sàng cao nhưng gây ra tình trạng không nhất quán giữa các replica. **Versioning** (quản lý phiên bản) và **vector clock** được dùng để giải quyết vấn đề này.

- **Versioning:** 
  > **Versioning:**
    - Use **vector clocks** to track data versions and resolve conflicts.
      > Dùng **vector clock** để theo dõi các phiên bản dữ liệu và giải quyết xung đột (conflict).
    - Versioning means treating each data modification as a new immutable version of data.
      > Versioning nghĩa là coi mỗi lần sửa dữ liệu là tạo ra một phiên bản mới, không thay đổi được (immutable).

        <div>
        <img src="./images/consistent-server.png"   alt="Consisten hashing" width="400">
        <img src="./images/inconsistent-server.png"   alt="Inconsistent server" height="230">
        </div>
    
    - Server 1 changes the name , and server 2 also changes the name. These two changes are performed simultaneously. Now, we have conflicting values, called versions v1 and v2.
      > Server 1 đổi tên, và server 2 cũng đổi tên. Hai thay đổi này diễn ra cùng lúc. Giờ ta có hai giá trị xung đột nhau, gọi là phiên bản v1 và v2.


- **Vector Clock**
  > **Vector clock**
    1. **Setup**: A vector clock is a [server, version] pair associated with a data item. It can be used to check
        if one version precedes, succeeds, or in conflict with others.
       > **Cấu trúc:** vector clock là tập các cặp [server, version] gắn với một mục dữ liệu. Nó dùng để kiểm tra một phiên bản đứng trước, đứng sau, hay đang xung đột với các phiên bản khác.
        - Assume a vector clock represented by D([S1, v1], [S2, v2], …, [Sn, vn]), If data item D is written to server
        Si, the system must perform one of the following tasks.
          > Giả sử vector clock được biểu diễn là D([S1, v1], [S2, v2], …, [Sn, vn]). Khi mục dữ liệu D được ghi vào server Si, hệ thống phải thực hiện một trong các việc dưới đây.
        - Where: `D` is the data item.`Si` is the server identifier.`vi` is the version counter for the data at server `Si`.
          > Trong đó: `D` là mục dữ liệu, `Si` là định danh của server, `vi` là bộ đếm phiên bản của dữ liệu tại server `Si`.

    2. **Updating the Vector Clock:**  When a data item is modified at a server:
       > **Cập nhật vector clock:** khi một mục dữ liệu được sửa tại một server:
        - If the server exists in the vector clock, its version counter is incremented.
          > Nếu server đó đã có trong vector clock, tăng bộ đếm phiên bản của nó lên.
        - Otherwise, a new entry is added to the vector clock.
          > Nếu chưa có, thêm một mục mới vào vector clock.

    3. **Conflict Detection:**
       > **Phát hiện xung đột:**
        - **No Conflict:** A version X is an ancestor of version Y if all counters in X are less than or equal to those in Y.
          > **Không xung đột:** phiên bản X là tổ tiên (ancestor) của phiên bản Y nếu mọi bộ đếm trong X đều nhỏ hơn hoặc bằng bộ đếm tương ứng trong Y.
        - **Conflict Exists:** Two versions are siblings if there is at least one counter in Y that is less than its counterpart in X.
          > **Có xung đột:** hai phiên bản là anh em (sibling) nếu có ít nhất một bộ đếm trong Y nhỏ hơn bộ đếm tương ứng trong X (và ngược lại).

    4. **Conflict Resolution:** When conflicts are detected (sibling versions), the system relies on application-specific logic or client intervention to   reconcile the data.
       > **Giải quyết xung đột:** khi phát hiện xung đột (các phiên bản sibling), hệ thống dựa vào logic riêng của ứng dụng hoặc để client can thiệp để hợp nhất dữ liệu.

        <p align="center">
        <img src="./images/vector-clock.png"  alt="Server hashing" width="500">
        </p>

> 💡 **ND:** Ví dụ trong sách (khớp với hình trên): D1([Sx, 1]) → sửa tiếp ở Sx thành D2([Sx, 2]) → hai client sửa song song ở Sy và Sz, tạo ra D3([Sx, 2], [Sy, 1]) và D4([Sx, 2], [Sz, 1]). D3 và D4 xung đột (không bên nào lớn hơn hẳn bên kia), client gộp lại và ghi ở Sx thành D5([Sx, 3], [Sy, 1], [Sz, 1]).

- **Challenges:**
  > **Thách thức:**
  - Increased complexity for clients.
    > Client phải xử lý phức tạp hơn.
  - Vector clock size may grow with many updates, requiring trimming strategies to limit its size.
    > Kích thước vector clock có thể phình to sau nhiều lần cập nhật, cần có chiến lược cắt bớt để giới hạn kích thước.


### 5. Handling Failures
> **5. Xử lý sự cố**

#### a. Failure Detection
> **a. Phát hiện sự cố**

It is insufficient to believe that a server is down because another server says so.Usually, it requires at least two independent sources of information to mark a server down.

> Không đủ để tin một server đã sập chỉ vì một server khác nói vậy. Thường cần ít nhất hai nguồn thông tin độc lập mới đánh dấu một server là đã sập.

- **Gossip Protocol:**
  > **Gossip protocol** (giao thức "buôn chuyện" – các node truyền tin cho nhau như lan tin đồn):

    <div style="margin-left:3rem">
        <img src="./images/gossip-protocol.png"  alt="Gossip protocol" width="600">
    </div>

    - Each node maintains member IDs and heartbeat counters.
      > Mỗi node lưu danh sách ID các thành viên và bộ đếm **heartbeat** (tín hiệu "còn sống") của từng thành viên.
    - Each node periodically increments its heartbeat counter.
      > Mỗi node định kỳ tăng bộ đếm heartbeat của chính nó.
    - Each node periodically sends heartbeats to a set of random nodes.
      > Mỗi node định kỳ gửi heartbeat tới một nhóm node ngẫu nhiên.
    - If the heartbeat has not increased for more than predefined periods, the member is
    considered as offline
      > Nếu heartbeat của một thành viên không tăng trong khoảng thời gian lâu hơn ngưỡng định sẵn, thành viên đó bị coi là đã offline.



#### b. Temporary Failures
> **b. Sự cố tạm thời**

- **Sloppy Quorum:** Use healthy nodes to maintain operations temporarily.
        <p align="center">
        <img src="./images/sloppy-quorum.png"   alt="Sloppy Quorum" width="400">
        </p>

  > **Sloppy quorum** (quorum nới lỏng): tạm thời dùng các node còn khỏe để duy trì hoạt động.

    - After detecting failures, the system needs to deploy certain mechanisms to ensure availability
      > Sau khi phát hiện sự cố, hệ thống cần áp dụng một số cơ chế để đảm bảo tính sẵn sàng.
    - Instead of enforcing the quorum requirement, the system chooses the first W healthy servers for writes and first R
    healthy servers for reads on the hash ring. 
      > Thay vì ép buộc đúng yêu cầu quorum, hệ thống chọn W server khỏe đầu tiên để ghi và R server khỏe đầu tiên để đọc trên hash ring.
    - Offline servers are ignored. If a server is unavailable, another server will process requests temporarily
      > Các server offline bị bỏ qua. Nếu một server không khả dụng, một server khác sẽ tạm thời xử lý request thay nó.


- **Hinted Handoff:** Offline servers catch up with changes upon recovery.
  > **Hinted handoff** (bàn giao kèm gợi ý): server offline sẽ được cập nhật lại các thay đổi khi hồi phục.
    - When the down server is up, changes will be pushed back to achieve data consistency
      > Khi server bị sập hoạt động trở lại, các thay đổi sẽ được đẩy về cho nó để dữ liệu nhất quán.

#### c. Permanent Failures
> **c. Sự cố vĩnh viễn**

- Use **Merkle Trees** for efficient synchronization between replicas.
    A **Merkle Tree** (or hash tree) is a data structure to efficiently detect and resolve inconsistencies between replicas during permanent failures. 
  > Dùng **Merkle tree** để đồng bộ hiệu quả giữa các replica. Merkle tree (hay hash tree – cây băm) là một cấu trúc dữ liệu giúp phát hiện và giải quyết hiệu quả tình trạng không nhất quán giữa các replica khi có sự cố vĩnh viễn.

- Working
  > **Cách hoạt động**
    1. **Structure:**
       > **Cấu trúc:**
        - **Leaf Nodes** store the hash of individual data blocks.
          > **Node lá** (leaf node) lưu giá trị băm của từng khối dữ liệu.
        - **Non-Leaf Nodes** store the hash of their child nodes.
          > **Node không phải lá** lưu giá trị băm của các node con.
        - The **root hash** represents the combined state of all data in the tree.
          > **Root hash** (giá trị băm ở gốc) đại diện cho trạng thái tổng hợp của toàn bộ dữ liệu trong cây.

    2. **Building a Merkle Tree:**
       > **Xây dựng Merkle tree:**
        - **Step 1:** Divide the key space into buckets.
          > **Bước 1:** chia không gian key thành các bucket (nhóm).
            
            <img src="./images/key-bucket.png"   alt="Key Bucket" width="500">

        - **Step 2:** Hash each key in a bucket using uniform hashing.
          > **Bước 2:** băm từng key trong bucket bằng một phương pháp băm đồng nhất (uniform hashing).

            <img src="./images/hash-key-bucket.png"   alt="Hash Key Bucket" width="500">

        - **Step 3:** Create a single hash for each bucket.
          > **Bước 3:** tạo một giá trị băm duy nhất cho mỗi bucket.
        
            <img src="./images/hash-bucket.png"   alt="Hash Bucket" width="500">

        - **Step 4:** Combine hashes of buckets to compute higher-level hashes, culminating in the root hash.
          > **Bước 4:** kết hợp giá trị băm của các bucket để tính giá trị băm ở tầng cao hơn, cuối cùng ra root hash.

            <img src="./images/merkel-tree.png"   alt="Merkel Tree" width="500">



    3. **Synchronization:**
       > **Đồng bộ:**
        - To synchronize two replicas:
          > Để đồng bộ hai replica:
            - Compare their root hashes.
              > So sánh root hash của chúng.
            - If the root hashes match, the replicas are consistent.
              > Nếu root hash giống nhau, hai replica đã nhất quán.
            - If the root hashes differ, compare child hashes recursively to identify inconsistent buckets.
              > Nếu root hash khác nhau, so sánh đệ quy giá trị băm của các node con để tìm ra những bucket không khớp.
        - Only the inconsistent data is synchronized.
          > Chỉ những dữ liệu không khớp mới được đồng bộ.

- Advantages
  > **Ưu điểm**
    - **Efficiency:** Only inconsistent data is synchronized, reducing data transfer.
      > **Hiệu quả:** chỉ đồng bộ dữ liệu không khớp, giảm lượng dữ liệu phải truyền.
    - **Scalability:** Effective for large datasets with minimal synchronization overhead.
      > **Khả năng mở rộng:** hiệu quả với tập dữ liệu lớn, chi phí đồng bộ thấp.
    - **Reliability:** Ensures data consistency across replicas.
      > **Độ tin cậy:** đảm bảo dữ liệu nhất quán giữa các replica.


### 6. Handling Data Center Outages
> **6. Xử lý sự cố mất cả data center**

- Replicate data across multiple data centers to ensure availability during outages.
  > Sao chép dữ liệu sang nhiều data center để đảm bảo tính sẵn sàng khi một data center bị sập.

---

## Write and Read Paths
> **Luồng ghi và luồng đọc**

### 1. Write Path (Based on Cassandra architecture)
> **1. Luồng ghi (dựa trên kiến trúc của Cassandra)**

<div style="margin-left:3rem">
    <img src="./images/write-path.png"   alt="Hash Bucket" width="500">
</div>

- Persist the write in a **commit log**.
  > Ghi thao tác ghi vào **commit log** (file log trên ổ đĩa, dùng để khôi phục dữ liệu khi sập) để không bị mất.
- Save data to a **memory cache**.
  > Lưu dữ liệu vào **memory cache** (bộ nhớ đệm trên RAM).
- Flush data to **SSTable** (Sorted String Table) on disk when cache is full.
  > Khi memory cache đầy, đẩy (flush) dữ liệu xuống **SSTable** (Sorted String Table – bảng các cặp key–value đã sắp xếp) trên ổ đĩa.

   

### 2. Read Path
> **2. Luồng đọc**

<div style="margin-left:3rem">
    <img src="./images/read-path.png"   alt="Hash Bucket" width="500">
    <img src="./images/read-path-without-cache.png"   alt="Hash Bucket" width="500">
</div>

- Check **memory cache** for the data.
  > Kiểm tra dữ liệu trong memory cache.
- If absent, use a **Bloom Filter** to locate the data in SSTables.
  > Nếu không có, dùng **Bloom filter** để xác định SSTable nào có thể chứa dữ liệu.
- Retrieve and return the data.
  > Đọc và trả dữ liệu về.

> 💡 **ND:** Bloom filter là cấu trúc dữ liệu xác suất, rất tiết kiệm bộ nhớ. Nó có thể trả lời "có thể có" nhầm (false positive) nhưng không bao giờ trả lời "không có" nhầm. Nhờ vậy hệ thống bỏ qua được phần lớn các SSTable chắc chắn không chứa key, giảm số lần đọc ổ đĩa.


---

## Final Architecture
> **Kiến trúc cuối cùng**

<p align="center">
<img src="./images/final-architecture.png"   alt="Hash Bucket" width="500">
</p>


-  Clients communicate with the key-value store through simple APIs: get(key) and put(key,
value).
   > Client giao tiếp với key-value store qua các API đơn giản: get(key) và put(key, value).
- A coordinator is a node that acts as a proxy between the client and the key-value store.
  > **Coordinator** (node điều phối) là một node đóng vai trò proxy (trung gian) giữa client và key-value store.
- Nodes are distributed on a ring using consistent hashing.
  > Các node được phân bố trên ring bằng consistent hashing.
- The system is completely decentralized so adding and moving nodes can be automatic.
  > Hệ thống hoàn toàn phi tập trung (decentralized), nên việc thêm và di chuyển node có thể diễn ra tự động.
- Data is replicated at multiple nodes.
  > Dữ liệu được sao chép trên nhiều node.
- There is no single point of failure as every node has the same set of responsibilities.
  > Không có SPOF, vì mọi node đều có cùng một tập trách nhiệm như nhau.

