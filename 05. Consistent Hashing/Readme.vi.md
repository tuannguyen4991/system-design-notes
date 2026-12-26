# Chapter 5: Design Consistent Hashing
> **Chương 5: Thiết kế consistent hashing**

> 🇻🇳 Song ngữ: mỗi đoạn gốc tiếng Anh có bản dịch tiếng Việt (khung trích dẫn) ngay bên dưới. Bản gốc: [Readme.md](./Readme.md). Thuật ngữ: [GLOSSARY.vi.md](../GLOSSARY.vi.md).

## Introduction
> **Giới thiệu**

This chapter explores consistent hashing, a technique essential for achieving horizontal scaling by efficiently distributing requests and data across servers. It minimizes data redistribution when servers are added or removed and ensures an even distribution of data to mitigate issues like server hotspots.

> Chương này tìm hiểu **consistent hashing** (băm nhất quán) – một kỹ thuật thiết yếu để đạt được horizontal scaling bằng cách phân phối request và dữ liệu lên các server một cách hiệu quả. Kỹ thuật này giảm thiểu lượng dữ liệu phải phân phối lại khi thêm hoặc bớt server, đồng thời đảm bảo dữ liệu được chia đều để hạn chế các vấn đề như **hotspot** (một server bị dồn quá nhiều tải).

## The Rehashing Problem
> **Vấn đề rehashing** (băm lại)

### Explanation
> **Giải thích**

In traditional hashing methods, such as `serverIndex = hash(key) % N`, data redistribution becomes problematic when the number of servers changes. For example:

> Với cách băm truyền thống như `serverIndex = hash(key) % N` (N là số server), việc phân phối lại dữ liệu trở thành vấn đề khi số lượng server thay đổi. Ví dụ:

- Removing a server causes most keys to be reassigned, leading to cache misses.
  > Bớt một server khiến phần lớn key bị gán lại sang server khác, dẫn tới hàng loạt **cache miss** (không tìm thấy dữ liệu trong cache).
- Adding a server results in unnecessary key redistributions.
  > Thêm một server cũng gây ra việc phân phối lại key một cách không cần thiết.

  <img src="./images/server-hashing.png"  alt="Server hashing" width="450">

- This approach works well when the size of the server pool is fixed. However, problems arise when new servers are added, or existing servers are removed.
  > Cách này hoạt động tốt khi số lượng server trong nhóm (server pool) cố định. Tuy nhiên, vấn đề phát sinh khi thêm server mới hoặc bớt server hiện có.

  <img src="./images/server-hashing-miss.png"  alt="Server hashing Miss" width="450">

### Key Issue
> **Vấn đề cốt lõi**

Redistribution of most keys when server count changes causes inefficiency and overload.

> Việc phải phân phối lại phần lớn key mỗi khi số server thay đổi gây lãng phí và quá tải.

## Consistent Hashing
> **Consistent hashing**

### Definition
> **Định nghĩa**

Consistent hashing ensures that only a fraction of keys are remapped when servers are added or removed. This minimizes disruptions and enhances scalability.

> Consistent hashing đảm bảo chỉ một phần nhỏ key bị ánh xạ lại khi thêm hoặc bớt server. Nhờ vậy giảm thiểu xáo trộn và tăng khả năng mở rộng.

> 💡 **ND:** Theo sách, với consistent hashing, trung bình chỉ khoảng **k/n** key phải ánh xạ lại (k là tổng số key, n là số server). Với cách `hash(key) % N`, khi N đổi thì gần như toàn bộ key đều đổi server.

### Key Concepts
> **Các khái niệm chính**

1. **Hash Space and Ring:** The hash space forms a continuous ring, with hash values distributed from `0` to `2^160-1` (e.g., using hash function like SHA-1). By connecting both ends we get a ring.
   > **Hash space và hash ring** (không gian băm và vòng băm): không gian băm là dải giá trị băm liên tục từ `0` đến `2^160-1` (ví dụ khi dùng hash function SHA-1). Nối hai đầu của dải này lại, ta được một vòng tròn (ring).

    <p align="center">
    <img src="./images/hash-ring.png"  alt="Hash Ring" width="450">
    </p>

- Using the same hash function f, we map servers based on server IP or name onto the ring.  
  > Dùng cùng hash function f đó, ta ánh xạ các server lên ring dựa trên IP hoặc tên server.

    <p align="center">
    <img src="./images/server-ring.png"  alt="Server Ring" width="450">
    </p>

1. **Server Lookup**
   > **Tìm server cho một key**
- A key's server is determined by traversing clockwise on the ring until a server is found.
  > Server lưu một key được xác định bằng cách đi theo chiều kim đồng hồ trên ring (bắt đầu từ vị trí của key) cho đến khi gặp server đầu tiên.

  <p align="center">
  <img src="./images/server-lookup.png"  alt="Server Lookup" width="450">
  </p>

2. **Adding and Removing Servers**
   > **Thêm và bớt server**
- Adding a server redistributes only nearby keys. Only a fraction of keys are redistributed to the new server.
  > Thêm một server chỉ làm phân phối lại các key ở gần nó. Chỉ một phần nhỏ key được chuyển sang server mới.
  
  <p align="center">
  <img src="./images/adding-server.png"  alt="Adding Server" width="450">
  </p>

- Removing a server affects only the keys in its range. Only keys from the removed server are reassigned to the next server clockwise.
  > Bớt một server chỉ ảnh hưởng tới các key nằm trong phạm vi của nó. Chỉ những key của server bị bớt mới được gán lại cho server kế tiếp theo chiều kim đồng hồ.

  <p align="center">
  <img src="./images/removing-server.png"  alt="Removing Server" width="450">
  </p>

## Challenges and Solutions
> **Thách thức và giải pháp**

### Two Issues in Basic Approach
> **Hai vấn đề của cách làm cơ bản**

1. **Uneven Partition Sizes:** Servers may have unequal data partitions.
   > **Kích thước partition không đều:** mỗi server có thể phụ trách một đoạn (**partition**) trên ring có độ dài khác nhau.
2. **Non-uniform Key Distribution:** Some servers may receive significantly more keys than others.
   > **Key phân bố không đều:** một số server có thể nhận nhiều key hơn hẳn các server khác.

### Solution: Virtual Nodes
> **Giải pháp: virtual node** (node ảo)

- Each server is represented by multiple virtual nodes on the ring uniformly distrubuted on the ring.
  > Mỗi server được đại diện bởi nhiều **virtual node** (node ảo) rải đều trên ring.
- Virtual nodes improve key distribution and balance load. As the number of virtual nodes increases, the distribution of keys       becomes more balanced. This is because the standard deviation gets smaller with more virtual nodes, leading to balanced data distribution.
  > Virtual node giúp key phân bố tốt hơn và cân bằng tải. Số virtual node càng nhiều thì key phân bố càng đều, vì độ lệch chuẩn (standard deviation) càng nhỏ, dẫn tới dữ liệu được chia cân bằng.
   
  <p align="center">
  <img src="./images/virtual-nodes.png"   alt="Virtual Nodes" width="450">
  </p>

> 💡 **ND:** Số liệu trong sách: với 100–200 virtual node mỗi server, độ lệch chuẩn vào khoảng 10% (100 node) đến 5% (200 node) so với mức trung bình. Trade-off: càng nhiều virtual node thì càng tốn bộ nhớ để lưu thông tin về các node này.

## Affected Keys
> **Các key bị ảnh hưởng**

When servers are added or removed:

> Khi thêm hoặc bớt server:

- **Added Server:** Affected keys are those between the new server and its predecessor.
  In the following example server 4 is added onto the ring. The affected range starts from s4 (newly
  added node) and moves anticlockwise around the ring until a server is found (s3). Thus, keys
  located between s3 and s4 need to be redistributed to s4.
  > **Thêm server:** các key bị ảnh hưởng là những key nằm giữa server mới và server liền trước nó. Trong ví dụ dưới đây, server 4 được thêm vào ring. Phạm vi bị ảnh hưởng bắt đầu từ s4 (node mới thêm) và đi ngược chiều kim đồng hồ cho đến khi gặp một server (s3). Vì vậy, các key nằm giữa s3 và s4 cần được chuyển sang s4.

  <p align="center">
  <img src="./images/server-addition.png"   alt="Server Addition" width="450">
  </p>

- **Removed Server:** Affected keys are those between the removed server and its predecessor. In the following example when a server (s1) is removed, the affected range starts from s1
(removed node) and moves anticlockwise around the ring until a server is found (s0). Thus, keys located between s0 and s1 must be redistributed to s2.
  > **Bớt server:** các key bị ảnh hưởng là những key nằm giữa server bị bớt và server liền trước nó. Trong ví dụ dưới đây, khi server s1 bị bớt, phạm vi bị ảnh hưởng bắt đầu từ s1 (node bị bớt) và đi ngược chiều kim đồng hồ cho đến khi gặp một server (s0). Vì vậy, các key nằm giữa s0 và s1 phải được chuyển sang s2.
   
  <p align="center">
  <img src="./images/server-removed.png"   alt="Server Removed" width="450">
  </p>

## Benefits of Consistent Hashing
> **Lợi ích của consistent hashing**

- **Minimized Redistribution:** Only a fraction of keys are reassigned.
  > **Giảm thiểu việc phân phối lại:** chỉ một phần nhỏ key bị gán lại.
- **Scalability:** Enables horizontal scaling.
  > **Khả năng mở rộng:** giúp horizontal scaling dễ dàng.
- **Mitigates Hotspots:** Balances data distribution to avoid server overload.
  > **Hạn chế hotspot:** cân bằng việc phân phối dữ liệu để tránh server bị quá tải.

## Real-World Applications
> **Ứng dụng thực tế**

- Amazon Dynamo DB
- Apache Cassandra
- Discord
- Akamai CDN
- Maglev Load Balancer
