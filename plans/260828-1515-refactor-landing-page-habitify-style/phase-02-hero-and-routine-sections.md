# Phase 02: Refactor Sticky Header & Hero Showcase với Photoreal Mockup

## Context Links
- Plan Overview: [plan.md](./plan.md)
- Phase 01: [phase-01-design-system-and-tokens.md](./phase-01-design-system-and-tokens.md)
- HTML: [index.html](../../index.html)

## Overview
- **Priority:** High
- **Status:** Pending
- **Description:** Tái cấu trúc Header tối giản và Hero section theo Habitify.me, hiển thị thiết bị iPhone 16 Pro photoreal (`mockup.png`) chứa ảnh chụp màn hình app thật (`screenshots/05.png` hoặc `screenshots/04.png`) thay vì mini-app giả lập.

## Key Insights
- **Sticky Header**: Thanh kính mờ siêu nhẹ `bg-white/80 backdrop-blur-md border-b border-slate-100`, gồm logo P2C Speak, menu điều hướng, link Privacy Policy và nút "Tải App Miễn Phí".
- **Hero Section**:
  - Badge đầu trang: `🏆 Tuyển Tập Ứng Dụng Học Tập Nổi Bật 2026`.
  - Headline lớn 2 dòng: *"Luyện IELTS Speaking Chuẩn Bản Xứ, Bắt Đầu Từ Google Sheet Của Bạn"*.
  - Subheadline ngắn gọn: *"Biến mọi bảng tính câu hỏi thành phòng luyện phản xạ thông minh. Nghe phát âm song ngữ US/UK, luyện Shadowing đa tốc độ và bứt phá Band 8.0+ từ vựng."*
  - Nhóm nút Store Download chính thức: App Store (Apple badge) & Google Play Store (Play badge).
  - Thanh đánh giá Store Review Bar:
    - App Store 4.8★ từ 2,500+ học viên.
    - Google Play 4.7★.
    - Huy hiệu "App of the Day" từ App Store Editors.
- **Hero Device Mockup**:
  - Sử dụng khung `mockup.png` lồng ảnh chụp màn hình chất lượng cao `screenshots/05.png` (Câu trả lời mẫu Band 8.0+ và giao diện lật thẻ phản xạ).
  - Thêm các thẻ nổi (Floating feature pills) xung quanh thiết bị: *"✨ Tự động nhận diện câu hỏi"*, *"🎧 100% Giọng bản xứ US/UK"*.

## Todo List
- [ ] Refactor `<header>` sang phong cách Habitify Clean Glass
- [ ] Tái cấu trúc Hero Section với Headline, Subheadline và Store Buttons
- [ ] Thêm dải đánh giá Store Trust Rating Bar (App Store & Google Play)
- [ ] Hiển thị thiết bị Hero với khung `mockup.png` lồng ảnh thật `screenshots/05.png`

## Success Criteria
- Hero hiển thị sang trọng, độ tương phản chuẩn xác, khung điện thoại photoreal sắc nét.
