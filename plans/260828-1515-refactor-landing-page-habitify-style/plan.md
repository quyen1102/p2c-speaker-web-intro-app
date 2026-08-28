---
title: "Refactor Landing Page theo phong cách tối giản Habitify.me & Mockup Chuẩn nf11"
description: "Kế hoạch refactor giao diện P2C Speak sang phong cách Apple Minimalist (Habitify.me), sử dụng mockup.png chuẩn photoreal từ nf11-app-store-screenshots hiển thị ảnh chụp màn hình thật"
status: "completed"
priority: "high"
effort: "medium"
branch: "main"
tags: ["landing-page", "ui-ux", "habitify-style", "minimalism", "photoreal-mockup", "app-store-screenshots"]
created: "2026-08-28T15:20:00+07:00"
---

# Overview Plan: Refactor Landing Page P2C Speak (Habitify Style + Photoreal Mockup)

Kế hoạch tái cấu trúc giao diện landing page sang phong cách **Apple Minimalist & Clean Space** (chuẩn Habitify.me), thay thế mini-app giả lập bằng **khung thiết bị Photoreal iPhone 16 Pro (`mockup.png`)** hiển thị các ảnh chụp màn hình thật của ứng dụng (`01.png` - `07.png`) theo kỹ thuật chuẩn từ project `nf11-app-store-screenshots`.

## Các Giai Đoạn Thực Hiện

| Phase | Nội Dung | Trạng Thái | File Chi Tiết |
|---|---|---|---|
| **Phase 01** | Thiết lập Design System & Tokens (Apple Minimalist Light Theme) + Mockup Frame CSS | Completed | [phase-01-design-system-and-tokens.md](./phase-01-design-system-and-tokens.md) |
| **Phase 02** | Refactor Sticky Header & Hero Showcase với Photoreal `mockup.png` Frame | Completed | [phase-02-hero-and-routine-sections.md](./phase-02-hero-and-routine-sections.md) |
| **Phase 03** | Daily Speaking Routine & Interactive Screenshot Gallery Showcase (5 Màn Hình Cốt Lõi) | Completed | [phase-03-bento-grid-and-comparison.md](./phase-03-bento-grid-and-comparison.md) |
| **Phase 04** | Hoàn thiện Success Stories, Final CTA, Footer & Kiểm thử hiển thị | Completed | [phase-04-social-proof-footer-and-testing.md](./phase-04-social-proof-footer-and-testing.md) |

## Dependencies & Ràng Buộc
- 100% mã nguồn tĩnh (HTML/CSS/JS thuần), chạy ngay khi đẩy lên GitHub Pages.
- Sử dụng trực tiếp `mockup.png` (977x1999) chuẩn tọa độ `PHONE_SCREEN` (L: 5.32%, T: 2.50%, W: 89.25%, H: 94.90%, Aspect Ratio: 977/1999).
- Giữ nguyên trang chính sách bảo mật độc lập [privacy.html](../../privacy.html).
