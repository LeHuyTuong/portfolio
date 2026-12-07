# vn-type — chữ tiếng Việt

Cỡ tối thiểu 14px. Lỗi: VT1–VT4, VT6, VT7 trên trang tiếng Việt; VT8–VT10 mọi ngôn ngữ. Cảnh báo: VT1 trên ký hiệu, VT5, VT7 trên trang tiếng Anh, VT8 khi một lớp cố định luôn che chữ. VT11: màn đứng yên trống quá 60% là cảnh báo, từ 90% là lỗi.

## http://localhost:4962/gioi-thieu @1440x900 — 5 lỗi, 1 cảnh báo (64 khối chữ tiếng Việt)

Ảnh có khoanh: [gioi-thieu-1440x900.png](gioi-thieu-1440x900.png)

Không tính lỗi: 17 chữ lúc chụp đang chạy hiệu ứng, đo lại sau 1,5 giây hoặc ở vị trí cuộn khác thì đọc được ("Thiết", "kế", "tinh", "gọn", "BEST", "CONDO", "DEVELOPMENT", "TOWNSHIP").

| Mã | Mức | Phần tử | Chữ | Đo được |
|---|---|---|---|---|
| VT10 cột quá hẹp | lỗi | `strong` | Thông tin chính thức từ Sora Garden | cột chữ quá hẹp: 4 dòng, khoảng 9 ký tự mỗi dòng ở bề rộng 85px; cho khối rộng ra hoặc đưa xuống hàng riêng |
| VT9 chìm vào nền | lỗi | `strong` | “Sora Garden không chỉ là nơi để trở về, mà còn là không gian nơi ngườ | "“Sora", "Garden", "không", "chỉ", "là", "nơi" và 1 chữ nữa chìm vào nền: 100% nét chữ dưới tương phản 4.5, giữa là 3.3 [ảnh](gioi-thieu-1440x900-ink1.png) |
| VT9 chìm vào nền | lỗi | `h2.font-display.display-text-2` | Hành trình gieo hạt – Vườn nở rộn dài | "Hành", "Vườn", "rộn", "dài" chìm vào nền: 84% nét chữ dưới tương phản 3, giữa là 1.8 [ảnh](gioi-thieu-1440x900-ink2.png) |
| VT9 chìm vào nền | lỗi | `p` | Sora Garden cam kết mang đến không gian sống xanh, an toàn và minh bạc | "Garden", "cam", "kết", "mang", "không", "gian" và 24 chữ nữa chìm vào nền: 100% nét chữ dưới tương phản 4.5, giữa là 1.6 [ảnh](gioi-thieu-1440x900-ink3.png) |
| VT8 chữ không hiện | lỗi | `strong` | Cộng đồng năng động | "năng", "động", "đồng" bị `img.lazy.entered` che [ảnh](gioi-thieu-1440x900-ink4.png) |
| VT11 màn trống | cảnh báo | `màn` | cuộn từ 6300px tới 6544px | tới 65% màn không có chữ, ảnh hay khối nào, cả khi đo lại sau 1,5 giây và lệch 1/5 màn; khôi phục bố cục gốc (section cao 1 màn, sticky, cỡ ảnh) hoặc phóng ảnh có sẵn, không thêm chữ hay ảnh bịa [ảnh](gioi-thieu-1440x900-empty1.png) |

## http://localhost:4962/gioi-thieu @1280x800 — 8 lỗi, 1 cảnh báo (64 khối chữ tiếng Việt)

Ảnh có khoanh: [gioi-thieu-1280x800.png](gioi-thieu-1280x800.png)

Không tính lỗi: 43 chữ lúc chụp đang chạy hiệu ứng, đo lại sau 1,5 giây hoặc ở vị trí cuộn khác thì đọc được ("Thiết", "kế", "tinh", "gọn", "Vị", "trí", "chiến", "lược").

| Mã | Mức | Phần tử | Chữ | Đo được |
|---|---|---|---|---|
| VT10 cột quá hẹp | lỗi | `strong` | Thông tin chính thức từ Sora Garden | cột chữ quá hẹp: 4 dòng, khoảng 9 ký tự mỗi dòng ở bề rộng 76px; cho khối rộng ra hoặc đưa xuống hàng riêng |
| VT9 chìm vào nền | lỗi | `strong` | “Sora Garden không chỉ là nơi để trở về, mà còn là không gian nơi ngườ | "“Sora", "Garden", "không", "chỉ", "là", "nơi" và 1 chữ nữa chìm vào nền: 100% nét chữ dưới tương phản 4.5, giữa là 3.3 [ảnh](gioi-thieu-1280x800-ink1.png) |
| VT9 chìm vào nền | lỗi | `h2.font-display.display-text-2` | Hành trình gieo hạt – Vườn nở rộn dài | "Hành", "Vườn", "rộn", "dài" chìm vào nền: 83% nét chữ dưới tương phản 3, giữa là 1.8 [ảnh](gioi-thieu-1280x800-ink2.png) |
| VT9 chìm vào nền | lỗi | `p` | Sora Garden cam kết mang đến không gian sống xanh, an toàn và minh bạc | "Garden", "cam", "kết", "mang", "không", "gian" và 24 chữ nữa chìm vào nền: 100% nét chữ dưới tương phản 4.5, giữa là 1.7 [ảnh](gioi-thieu-1280x800-ink3.png) |
| VT8 chữ không hiện | lỗi | `strong` | Cộng đồng năng động | "năng", "động", "đồng" bị `img.lazy.entered` che [ảnh](gioi-thieu-1280x800-ink4.png) |
| VT9 chìm vào nền | lỗi | `p` | Kế thừa hơn 100 năm phát triển đô thị tại Nhật Bản từ Tập đoàn Sora De | "minh," chìm vào nền: 46% nét chữ dưới tương phản 4.5, giữa là 8.9 [ảnh](gioi-thieu-1280x800-ink5.png) |
| VT9 chìm vào nền | lỗi | `p` | Hơn cả những công trình, Sora Development mang đến một mô hình đô thị  | "Hơn", "thị", "City" chìm vào nền: 82% nét chữ dưới tương phản 4.5, giữa là 2.1 [ảnh](gioi-thieu-1280x800-ink6.png) |
| VT9 chìm vào nền | lỗi | `div.body-2.mt-2` | Phát triển đô thị | "Phát" chìm vào nền: 58% nét chữ dưới tương phản 4.5, giữa là 2.1 [ảnh](gioi-thieu-1280x800-ink7.png) |
| VT11 màn trống | cảnh báo | `màn` | cuộn từ 5600px tới 5934px | tới 64% màn không có chữ, ảnh hay khối nào, cả khi đo lại sau 1,5 giây và lệch 1/5 màn; khôi phục bố cục gốc (section cao 1 màn, sticky, cỡ ảnh) hoặc phóng ảnh có sẵn, không thêm chữ hay ảnh bịa [ảnh](gioi-thieu-1280x800-empty1.png) |

## http://localhost:4962/gioi-thieu @390x844 — 5 lỗi, 2 cảnh báo (62 khối chữ tiếng Việt)

Ảnh có khoanh: [gioi-thieu-390x844.png](gioi-thieu-390x844.png)

Không tính lỗi: 4 chữ lúc chụp đang chạy hiệu ứng, đo lại sau 1,5 giây hoặc ở vị trí cuộn khác thì đọc được ("TOWNSHIP", "DEVELOPMENT", "HIGH").

| Mã | Mức | Phần tử | Chữ | Đo được |
|---|---|---|---|---|
| VT9 chìm vào nền | lỗi | `p` | Được kiến tạo từ tâm huyết hướng đến một không gian sống giao hòa giữa | "thấy" chìm vào nền: 61% nét chữ dưới tương phản 4.5, giữa là 4.0 [ảnh](gioi-thieu-390x844-ink1.png) |
| VT9 chìm vào nền | lỗi | `td` | Thông tin căn hộ | "hộ" chìm vào nền: 61% nét chữ dưới tương phản 4.5, giữa là 4.4 [ảnh](gioi-thieu-390x844-ink2.png) |
| VT9 chìm vào nền | lỗi | `span` | 1BR + 1 WC: 38.8 – 47.2 m2 | "m2" chìm vào nền: 71% nét chữ dưới tương phản 4.5, giữa là 4.5 [ảnh](gioi-thieu-390x844-ink3.png) |
| VT9 chìm vào nền | lỗi | `span` | 1BR + 1MR + 1 WC: 50.3 – 56.4 m2 | "1MR", "WC:" chìm vào nền: 99% nét chữ dưới tương phản 4.5, giữa là 4.3 [ảnh](gioi-thieu-390x844-ink4.png) |
| VT9 chìm vào nền | lỗi | `p` | Lô H5 & H7, Phường Hòa Phú, Thành phố Thủ Dầu Một | "phố", "Thủ", "Dầu" chìm vào nền: 100% nét chữ dưới tương phản 4.5, giữa là 4.2 [ảnh](gioi-thieu-390x844-ink5.png) |
| VT11 màn trống | cảnh báo | `màn` | cuộn tới 844px | 71% màn không có chữ, ảnh hay khối nào, cả khi đo lại sau 1,5 giây và lệch 1/5 màn; khôi phục bố cục gốc (section cao 1 màn, sticky, cỡ ảnh) hoặc phóng ảnh có sẵn, không thêm chữ hay ảnh bịa [ảnh](gioi-thieu-390x844-empty1.png) |
| VT11 màn trống | cảnh báo | `màn` | cuộn tới 5908px | 69% màn không có chữ, ảnh hay khối nào, cả khi đo lại sau 1,5 giây và lệch 1/5 màn; khôi phục bố cục gốc (section cao 1 màn, sticky, cỡ ảnh) hoặc phóng ảnh có sẵn, không thêm chữ hay ảnh bịa [ảnh](gioi-thieu-390x844-empty2.png) |

