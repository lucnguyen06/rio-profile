# Nguyễn Tấn Lực | lcnguyen Profile

Profile page cá nhân theo phong cách **Sony Viewfinder × Dark Bento**.

## Tính năng

- **Sony Viewfinder × Dark Bento** — Thanh telemetry HUD (giờ Việt Nam, trạng thái đồng bộ Lanyard), khung ngắm máy ảnh và bố cục Bento responsive
- **Discord Presence & Badges** — Kết nối Lanyard API hiển thị trạng thái Discord/Spotify (kèm ảnh bìa vinyl & tiến trình phát) cùng huy hiệu từ `data/badges/`
- **Avatar Decorations** — Tự động dùng trang trí Discord hoặc xoay ảnh trang trí từ `data/decoration/`, kèm nút **Đổi khung** thủ công
- **Giải Mã Sinh Nhật Rio** — Mini-game đoán ngày sinh nhật (`6` lượt, gợi ý Higher/Lower theo từng ô Ngày/Tháng/Năm, 3 gợi ý tăng dần), mở khóa thiệp bí mật, badge và bộ đếm ngược realtime
- **Sở thích tương tác & Liên hệ** — Chuyển đổi chi tiết sở thích (Cầu lông, Nghe nhạc, Đi bộ, Nhiếp ảnh) và liên kết mạng xã hội / copy email nhanh
- **Unity Rich Text Colorizer** — Modal tạo mã màu gradient & định dạng Rich Text cho Unity UI

## Cấu trúc dự án

```text
rio-profile/
├── index.html      # Cấu trúc HTML Viewfinder Bento
├── styles.css      # Design system Sony Viewfinder × Dark Bento
├── script.js       # Logic Lanyard, Birthday mini-game, Sở thích, Colorizer
├── PRODUCT.md      # Thông tin sản phẩm
├── DESIGN.md       # Hệ thống thiết kế Viewfinder × Bento
├── README.md       # Tài liệu dự án
└── data/
    ├── background/ # Ảnh nền (960, 1440, 1920px)
    ├── decoration/ # Ảnh trang trí avatar anime/fantasy
    └── badges/     # Discord badge SVG icons
```

## Cách chạy

```bash
npx serve .
# hoặc
python -m http.server 5500
```

Truy cập: `http://localhost:5500` (hoặc port tương ứng của `serve`).
