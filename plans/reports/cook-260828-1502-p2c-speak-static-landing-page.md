# Cook Report: P2C Speak Static Landing Page & Store Compliance

**Date**: 2026-08-28 15:02  
**Type**: Cook (`cook`)  
**Project**: P2C Speak (IELTS Speaking AI Trainer)

---

## 1. Overview & Objective Completed
- Chuyển đổi toàn bộ giải pháp sang mã nguồn **HTML, CSS, JavaScript tĩnh 100%** nằm ngay tại thư mục gốc (`root`) của repository.
- Đảm bảo khi người dùng đẩy (`git push`) lên GitHub và bật GitHub Pages (chọn branch `main` / folder `/(root)`), trang web hoạt động ngay lập tức 100% không cần bất kỳ bước build hoặc cài đặt `node_modules` nào.
- Tạo riêng trang **`privacy.html`** độc lập đạt chuẩn của **Google Play Console** và **Apple App Store Connect** để làm Privacy Policy URL khi phát hành ứng dụng.

---

## 2. File Artifacts Created

| File | Purpose |
|---|---|
| `index.html` | Trang chủ Landing Page chính với đầy đủ animation, Tailwind CSS CDN, font Outfit/Inter, 3D Phone Mockup |
| `privacy.html` | Trang Chính Sách Bảo Mật tĩnh độc lập dành cho Store Reviewers (`/privacy.html`) |
| `styles.css` | Tùy biến hiệu ứng Aurora Glow, 3D Card Flip (`rotateY 180deg`), Sound waves, Glassmorphism |
| `app.js` | Toàn bộ logic tương tác JavaScript thuần: Web Speech TTS (US/UK, 0.5x-2.0x), Card Flip, Sheet Sync Simulator, Canvas Confetti |
| `favicon.svg` | Icon SVG chất lượng cao cho trang web |
| `.nojekyll` | Ngăn chặn Jekyll can thiệp khi deploy GitHub Pages |
| `README.md` | Hướng dẫn 30 giây kích hoạt GitHub Pages và bảng tra cứu URL nộp store |
| `screenshots/` | Thư mục chứa toàn bộ 7 ảnh chụp màn hình thực tế từ app (`01.png` - `07.png`) |

---

## 3. Verification & Store Readiness
- [x] Zero-build runtime: Mở trực tiếp `index.html` hoặc `privacy.html` trên bất kỳ trình duyệt nào đều hiển thị trọn vẹn.
- [x] Tương tác 3D Phone: Lật thẻ mượt mà, phát âm Web Speech API không cần backend.
- [x] Google Play & App Store Compliance: Mục thu thập tài khoản, Microphone, Google Sheet, và thủ tục xóa dữ liệu (Data Deletion via email `p2c.ixteam@gmail.com`) được trình bày minh bạch.
- [x] 100% Responsive trên Mobile, Tablet và Desktop màn hình lớn.
