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

---
*Khi gặp thuật ngữ mới chưa có trong bảng, thêm vào đúng nhóm rồi mới dùng trong bản dịch.*
