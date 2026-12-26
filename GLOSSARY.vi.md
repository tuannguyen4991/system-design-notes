# Bảng thuật ngữ (Glossary) – System Design

Đây là nguồn chuẩn duy nhất về cách dịch thuật ngữ. Tất cả các bản dịch `Readme.vi.md` và câu trả lời trên NotebookLM đều phải tuân theo bảng này.

## Quy ước chung

1. **Thuật ngữ kỹ thuật cốt lõi giữ nguyên tiếng Anh.** Đây là những từ sẽ gặp trong phỏng vấn, tài liệu và code (xem mục A).
2. **Lần đầu xuất hiện trong mỗi chương** thì in đậm và giải thích ngắn bằng tiếng Việt trong ngoặc. Ví dụ: **load balancer** (bộ cân bằng tải). Các lần sau chỉ cần viết tiếng Anh.
3. **Từ thông dụng thì dịch sang tiếng Việt** (xem mục B). Lần đầu xuất hiện có thể kèm tiếng Anh trong ngoặc, ví dụ: khả năng mở rộng (scalability).
4. **Không dịch:** tên sản phẩm, công nghệ (MySQL, Redis, Kafka…), code, tên biến, URL, đường dẫn ảnh.
5. **Văn phong:** ngắn gọn, giống kỹ sư Việt Nam trao đổi với nhau, tránh dịch word-by-word.

## A. Giữ nguyên tiếng Anh (kèm giải nghĩa)

### Kiến trúc & hạ tầng
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| server / web server | máy chủ / máy chủ web |
| client | phía người dùng (trình duyệt, app) gửi request |
| request / response | yêu cầu / phản hồi |
| web tier / data tier / cache tier | tầng web / tầng dữ liệu / tầng cache |
| load balancer | bộ cân bằng tải |
| DNS | hệ thống phân giải tên miền thành địa chỉ IP |
| GeoDNS | DNS định tuyến người dùng theo vị trí địa lý |
| CDN (Content Delivery Network) | mạng phân phối nội dung |
| origin server | máy chủ gốc chứa nội dung (đứng sau CDN) |
| data center | trung tâm dữ liệu |
| failover | tự động chuyển sang thành phần dự phòng khi có sự cố |
| stateless / stateful | không lưu trạng thái / có lưu trạng thái |
| session | phiên làm việc của người dùng |
| auto-scaling | tự động tăng/giảm số server theo tải |
| message queue | hàng đợi thông điệp |
| producer / publisher | bên tạo và gửi message |
| consumer / subscriber | bên nhận và xử lý message |
| API / endpoint | giao diện lập trình / điểm truy cập API |
| API gateway | cổng đứng trước các service (xác thực, định tuyến, rate limiting…) |
| middleware | lớp trung gian xử lý request trước khi tới server |
| microservices | kiến trúc chia hệ thống thành nhiều service nhỏ, độc lập |
| tech stack | bộ công nghệ đang dùng |
| L1 / L2 cache | bộ nhớ đệm cấp 1 / cấp 2 tích hợp trên CPU |
| disk seek | thao tác tìm vị trí dữ liệu trên ổ đĩa |

### Mở rộng hệ thống (scaling)
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| scaling | mở rộng hệ thống |
| vertical scaling (scale up) | mở rộng theo chiều dọc: nâng cấp CPU, RAM cho một máy |
| horizontal scaling (scale out) | mở rộng theo chiều ngang: thêm nhiều máy |
| SPOF (single point of failure) | điểm lỗi duy nhất, hỏng một chỗ là sập cả hệ thống |
| redundancy | dư thừa/dự phòng |
| high availability (HA) | tính sẵn sàng cao |
| latency | độ trễ |
| throughput | thông lượng |
| QPS (queries per second) | số truy vấn mỗi giây |
| peak QPS | số truy vấn mỗi giây ở mức đỉnh tải |
| bandwidth | băng thông |
| SLA (Service Level Agreement) | cam kết mức chất lượng dịch vụ (thường đo bằng % thời gian sẵn sàng) |
| downtime | thời gian hệ thống ngừng hoạt động |
| DAU / MAU (Daily / Monthly Active Users) | số người dùng hoạt động hằng ngày / hằng tháng |
| back-of-the-envelope estimation | ước lượng nhanh (tính nhẩm sơ bộ quy mô, tài nguyên hệ thống) |
| bottleneck | nút thắt cổ chai |

### Database
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| database | cơ sở dữ liệu (có thể viết tắt CSDL) |
| relational database (SQL) | cơ sở dữ liệu quan hệ |
| NoSQL / non-relational database | cơ sở dữ liệu phi quan hệ |
| key-value store | kho lưu trữ dạng key–value |
| document store / column store / graph database | lưu trữ dạng document / dạng cột / dạng đồ thị |
| schema | cấu trúc bảng/dữ liệu |
| transaction | giao dịch (nhóm thao tác thực hiện nguyên vẹn) |
| replication | sao chép dữ liệu giữa nhiều node |
| master / slave | node chính (ghi) / node phụ (đọc). Thuật ngữ hiện đại: **primary / replica** |
| multi-master / circular replication | nhiều node chính / sao chép vòng |
| sharding / shard | phân mảnh dữ liệu theo chiều ngang / một mảnh dữ liệu |
| sharding key (partition key) | khóa dùng để quyết định dữ liệu nằm ở shard nào |
| resharding | chia lại shard |
| celebrity problem (hotspot key) | một key/shard bị truy cập quá nhiều |
| join | phép nối bảng |
| denormalization | phi chuẩn hóa: chấp nhận lưu trùng lặp để truy vấn nhanh hơn |
| serialize / deserialize | chuyển object thành chuỗi/bytes và ngược lại |

### Cache
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| cache | bộ nhớ đệm |
| cache hit / cache miss | tìm thấy / không tìm thấy dữ liệu trong cache |
| expiration policy / TTL | chính sách hết hạn / thời gian sống của dữ liệu |
| eviction policy | chính sách loại bỏ dữ liệu khi cache đầy |
| LRU / LFU / FIFO | loại bỏ mục ít dùng gần đây nhất / ít dùng nhất / vào trước ra trước |
| invalidate | vô hiệu hóa dữ liệu cache đã cũ |

### Vận hành
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| logging | ghi log |
| metrics | số liệu đo lường |
| monitoring / alerting | giám sát / cảnh báo |
| deploy / deployment | triển khai |
| CI/CD | tích hợp liên tục / triển khai liên tục |

### Rate limiting
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| rate limiter / rate limiting | bộ giới hạn tần suất request / việc giới hạn tần suất |
| throttle / throttling | giới hạn, bóp lưu lượng |
| DoS (Denial of Service) | tấn công từ chối dịch vụ |
| burst | lưu lượng tăng vọt trong thời gian ngắn |
| quota | hạn mức cho phép |
| token bucket | thuật toán xô token |
| leaking bucket | thuật toán xô rò rỉ |
| fixed window counter | bộ đếm theo cửa sổ thời gian cố định |
| sliding window log / sliding window counter | nhật ký / bộ đếm theo cửa sổ trượt |
| bucket size / refill rate | kích thước xô / tốc độ nạp lại token |
| HTTP 429 Too Many Requests | mã lỗi trả về khi request bị chặn vì vượt giới hạn |

### Đồng thời & phân tán
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| race condition | nhiều tiến trình cùng đọc/ghi một dữ liệu cùng lúc gây sai kết quả |
| lock | khóa, chỉ cho một tiến trình truy cập tại một thời điểm |
| atomic | nguyên tử: thao tác thực hiện trọn vẹn, không bị chen ngang |
| Lua script (Redis) | đoạn script chạy atomic bên trong Redis |
| sorted set (Redis) | tập hợp có sắp xếp theo điểm số trong Redis |
| eventual consistency | nhất quán sau cùng: dữ liệu có thể lệch tạm thời nhưng cuối cùng sẽ khớp |

### Consistent hashing
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| consistent hashing | băm nhất quán: khi thêm/bớt server chỉ một phần nhỏ key phải chuyển đi |
| rehashing | băm lại, phân phối lại key khi số server thay đổi |
| hash space / hash ring | không gian giá trị băm / vòng băm (nối hai đầu không gian băm) |
| virtual node | node ảo: một server được đại diện bởi nhiều điểm trên ring |
| partition | một đoạn dữ liệu/không gian key do một server phụ trách |
| hotspot | điểm nóng: một server/key bị dồn quá nhiều tải |
| server pool | nhóm server cùng phục vụ |
| SHA-1 | một hash function cho giá trị 160 bit |

### Hệ thống phân tán (distributed systems)
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| CAP theorem | định lý CAP: chỉ đạt được 2 trong 3: Consistency, Availability, Partition tolerance |
| partition tolerance / network partition | khả năng chịu phân vùng mạng / mạng bị đứt khiến các node không liên lạc được |
| CP / AP / CA system | hệ thống ưu tiên 2 trong 3 thuộc tính CAP tương ứng |
| stale data | dữ liệu cũ, chưa được cập nhật |
| replica | bản sao dữ liệu trên một node |
| quorum consensus (N, W, R) | đồng thuận theo số đông: N bản sao, W xác nhận khi ghi, R phản hồi khi đọc |
| strong / weak consistency | nhất quán mạnh / nhất quán yếu |
| tunable consistency | mức nhất quán điều chỉnh được (qua N, W, R) |
| versioning | quản lý phiên bản: mỗi lần sửa tạo một phiên bản mới |
| vector clock | tập cặp [server, version] dùng để phát hiện xung đột giữa các phiên bản |
| conflict / sibling | xung đột / các phiên bản song song xung đột nhau |
| gossip protocol | giao thức các node lan truyền thông tin cho nhau như lan tin đồn |
| heartbeat | tín hiệu "còn sống" gửi định kỳ |
| sloppy quorum | quorum nới lỏng: tạm dùng các node còn khỏe thay node bị sập |
| hinted handoff | bàn giao lại dữ liệu cho node khi nó hồi phục |
| Merkle tree (hash tree) | cây băm, dùng để tìm nhanh phần dữ liệu lệch giữa các replica |
| root hash | giá trị băm ở gốc cây |
| coordinator | node điều phối, làm trung gian giữa client và các node lưu dữ liệu |
| decentralized | phi tập trung, không có node đặc biệt |
| heterogeneity | các server có cấu hình, năng lực khác nhau |

### Sinh ID duy nhất
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| unique ID generator | bộ sinh ID duy nhất |
| auto-increment | khóa tự tăng của database |
| UUID (Universally Unique Identifier) | định danh duy nhất toàn cục, dài 128 bit |
| ticket server | database tập trung chuyên cấp số thứ tự (ID) |
| Snowflake (Twitter) | cách sinh ID 64 bit gồm timestamp + datacenter ID + machine ID + sequence number |
| timestamp | mốc thời gian, thường tính bằng mili giây |
| epoch | mốc thời gian gốc để tính timestamp |
| sign bit | bit dấu |
| sequence number | số thứ tự trong cùng một đơn vị thời gian |
| NTP (Network Time Protocol) | giao thức đồng bộ thời gian qua mạng |
| clock drift | độ lệch đồng hồ giữa các máy |

### Lưu trữ (storage engine)
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| hash table | bảng băm |
| commit log | file log trên ổ đĩa ghi mọi thao tác ghi, dùng để khôi phục |
| memory cache (memtable) | vùng đệm trên RAM chứa dữ liệu mới ghi |
| flush | đẩy dữ liệu từ bộ nhớ xuống ổ đĩa |
| SSTable (Sorted String Table) | file trên ổ đĩa chứa các cặp key–value đã sắp xếp |
| Bloom filter | cấu trúc dữ liệu xác suất kiểm tra nhanh "có thể có" / "chắc chắn không có" |
| immutable | bất biến, không sửa được sau khi tạo |

### Phỏng vấn system design
| Thuật ngữ | Giải nghĩa tiếng Việt |
|---|---|
| interviewer | người phỏng vấn |
| high-level design | thiết kế tổng quan: các thành phần chính và cách chúng kết nối |
| deep dive | đi sâu vào chi tiết một thành phần |
| edge case | trường hợp biên, hiếm gặp |
| over-engineering | thiết kế phức tạp quá mức cần thiết |
| news feed | bảng tin hiển thị bài đăng của bạn bè |
| hash function | hàm băm |

## B. Dịch sang tiếng Việt

| Tiếng Anh | Tiếng Việt |
|---|---|
| scalability | khả năng mở rộng |
| availability | tính sẵn sàng |
| reliability | độ tin cậy |
| consistency | tính nhất quán |
| durability | tính bền vững (dữ liệu không mất) |
| fault tolerance | khả năng chịu lỗi |
| performance | hiệu năng |
| trade-off | đánh đổi |
| requirement | yêu cầu |
| assumption | giả định |
| data retention | thời gian lưu giữ dữ liệu |
| use case | trường hợp sử dụng |
| traffic | lưu lượng truy cập (có thể giữ "traffic") |
| user | người dùng |
| asynchronous / synchronous | bất đồng bộ / đồng bộ |
| decouple | tách rời (giảm phụ thuộc) |
| key takeaways | ý chính cần nhớ |
| considerations | những điểm cần cân nhắc |
| workflow | luồng xử lý |
| buy-in | sự đồng thuận (interviewer đồng ý với hướng thiết kế) |
| wrap-up | tổng kết |
| reverse chronological order | thứ tự thời gian đảo ngược (mới nhất lên đầu) |
| constraint | ràng buộc |
| clockwise / anticlockwise | theo chiều kim đồng hồ / ngược chiều kim đồng hồ |
| predecessor | server liền trước (trên ring) |
| standard deviation | độ lệch chuẩn |
| mission-critical | sống còn, hỏng là ảnh hưởng cả hệ thống |

---
*Khi gặp thuật ngữ mới chưa có trong bảng, thêm vào đúng nhóm rồi mới dùng trong bản dịch.*
