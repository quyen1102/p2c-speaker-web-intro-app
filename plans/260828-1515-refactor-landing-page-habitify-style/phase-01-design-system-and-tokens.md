# Phase 01: Thiết lập Design System & CSS Photoreal Mockup Frame

## Context Links
- Plan Overview: [plan.md](./plan.md)
- Reference Project: [nf11-app-store-screenshots](../../../nf11-app-store-screenshots/src/components/editor/device-frames.tsx)
- Mockup Frame Asset: [mockup.png](../../mockup.png)
- Stylesheet: [styles.css](../../styles.css)

## Overview
- **Priority:** High
- **Status:** Pending
- **Description:** Chuyển đổi bảng màu sang Apple Minimalist Light Theme (Habitify.me) và thiết lập lớp CSS khung thiết bị `.device-mockup-frame` chuẩn xác theo tọa độ của `nf11-app-store-screenshots`.

## Key Insights & Mockup Specs
- **Tọa độ khung `mockup.png` (977x1999 iPhone 16 Pro)**:
  - `aspect-ratio: 977 / 1999;`
  - Vùng màn hình chứa ảnh chụp (`.screen-content`):
    - `left: 5.3224%;`
    - `top: 2.5012%;`
    - `width: 89.2528%;`
    - `height: 94.8974%;`
    - `border-radius: 48px;` (hoặc `16% / 7.4%`)
    - `z-index: 1;`
  - Lớp khung viền kim loại (`.frame-overlay`):
    - `position: absolute; inset: 0; z-index: 10; pointer-events: none;`
- **Bảng màu Minimalist**:
  - Nền: `#FFFFFF` (trắng thuần) và `#F8FAFC` (xám khói tinh tế).
  - Màu nhấn chính: Electric Blue `#2A67F4` (nút CTA, tab active), Forest/Mint Green `#10B981` (tiến độ, Band score).
  - Màu chữ: Deep Charcoal `#0F172A`, Slate Gray `#64748B`.
  - Viền thẻ: `1px solid #E2E8F0` kết hợp đổ bóng siêu nhẹ `shadow-sm` / `shadow-md`.

## Implementation Steps
1. Định nghĩa trong `styles.css` class `.device-phone-frame` và `.device-screen-img` chuẩn tỉ lệ 977/1999.
2. Thiết lập các utility classes cho ánh sáng nền nhẹ, thẻ bo góc `rounded-3xl` (24px) và typography `Outfit` / `Inter`.

## Todo List
- [ ] Định nghĩa CSS khung thiết bị iPhone 16 Pro photoreal (`mockup.png`)
- [ ] Cập nhật biến màu & typography tối giản trong `styles.css`
- [ ] Kiểm tra responsive khung mockup trên các kích thước màn hình

## Success Criteria
- Ảnh screenshot nằm chuẩn khít 100% bên trong khung `mockup.png`, không bị lệch viền, méo hình hay che mất nội dung.
