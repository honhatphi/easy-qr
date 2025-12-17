# EasyQR

EasyQR là ứng dụng web client-side để tạo, xem trước và in mã QR.  
Không cần backend, database hay API.

## 🚀 Tính năng

- ✅ Thêm và quản lý danh sách QR
- ✅ Xem trước QR theo thời gian thực (SVG)
- ✅ Giao diện in tối ưu
- ✅ Lưu lịch sử cục bộ qua localStorage
- ✅ Hỗ trợ in trực tiếp qua QZ Tray
- ✅ Export/Import dữ liệu JSON

## 📋 Yêu cầu môi trường

### Bắt buộc
- **Node.js**: >= 18.17.0 (khuyến nghị LTS)
- **npm**: >= 9.0.0 hoặc **yarn**: >= 1.22.0
- **Trình duyệt**: Chrome, Firefox, Edge (phiên bản mới nhất)

### Tùy chọn (để in trực tiếp)
- **QZ Tray**: >= 2.2.0 - [Tải về](https://qz.io/download/)
  - Cần cài đặt và chạy QZ Tray để sử dụng tính năng in trực tiếp

## 🛠️ Công nghệ sử dụng

| Công nghệ | Phiên bản | Mô tả |
|-----------|-----------|-------|
| Next.js | 14.1.0 | React framework với App Router |
| TypeScript | ^5 | Type-safe JavaScript |
| TailwindCSS | ^3.3.0 | Utility-first CSS |
| shadcn/ui | - | Component library |
| qrcode | ^1.5.3 | Tạo mã QR |
| qz-tray | ^2.2.5 | Kết nối máy in |

## 📦 Cài đặt và chạy dự án

### 1. Clone repository

```bash
git clone https://github.com/honhatphi/easy-qr.git
cd easy-qr
```

### 2. Cài đặt dependencies

```bash
# Sử dụng npm
npm install

# Hoặc sử dụng yarn
yarn install
```

### 3. Chạy ở môi trường development

```bash
# Sử dụng npm
npm run dev

# Hoặc sử dụng yarn
yarn dev
```

Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000)

### 4. Build cho production

```bash
# Build
npm run build

# Chạy production server
npm start
```

## 📁 Cấu trúc dự án

```
EasyQR/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Trang chủ
│   ├── print/             # Trang in
│   └── settings/          # Trang cài đặt
├── components/            # React components
│   ├── ui/               # UI components (shadcn)
│   ├── InputPanel.tsx    # Panel nhập liệu
│   ├── ListPanel.tsx     # Panel danh sách
│   ├── QrCard.tsx        # Card QR
│   ├── QrPreview.tsx     # Preview QR
│   └── HistoryPanel.tsx  # Panel lịch sử
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities và helpers
└── docs/                  # Tài liệu
```

## 🖨️ Cài đặt QZ Tray (tùy chọn)

QZ Tray cho phép in trực tiếp từ trình duyệt mà không cần hiện hộp thoại Print.

### Yêu cầu

- **Java Runtime Environment (JRE)**: >= 8 hoặc >= 11 (khuyến nghị)
  - QZ Tray cần Java để chạy
  - Tải Java: [https://adoptium.net/](https://adoptium.net/) (miễn phí)

### Các bước cài đặt

#### Bước 1: Cài đặt Java

**Windows:**
1. Tải [Adoptium JRE](https://adoptium.net/) (chọn phiên bản LTS, ví dụ: Temurin 11 hoặc 17)
2. Chạy file cài đặt `.msi`
3. Kiểm tra cài đặt:
   ```bash
   java -version
   ```

**macOS:**
```bash
# Sử dụng Homebrew
brew install --cask temurin
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install openjdk-11-jre
```

#### Bước 2: Cài đặt QZ Tray

1. Tải QZ Tray từ [https://qz.io/download/](https://qz.io/download/)
2. Chạy file cài đặt:
   - **Windows**: `qz-tray-2.2.x.exe`
   - **macOS**: `qz-tray-2.2.x.pkg`
   - **Linux**: `qz-tray-2.2.x.run`
3. Làm theo hướng dẫn cài đặt

#### Bước 3: Kết nối với ứng dụng

1. Khởi động QZ Tray (icon sẽ xuất hiện ở system tray)
2. Mở EasyQR và vào trang **Settings**
3. Click **"Connect to QZ Tray"**
4. Chấp nhận yêu cầu kết nối từ QZ Tray (popup sẽ hiện lên)
5. Chọn máy in và bắt đầu in

### Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Cách khắc phục |
|-----|-------------|----------------|
| "QZ Tray is not running" | QZ Tray chưa khởi động | Khởi động QZ Tray từ Start Menu |
| "Java not found" | Chưa cài Java | Cài đặt Java JRE |
| "Connection refused" | Firewall chặn | Cho phép QZ Tray trong Firewall |

## 📝 Scripts có sẵn

| Script | Mô tả |
|--------|-------|
| `npm run dev` | Chạy development server |
| `npm run build` | Build production |
| `npm start` | Chạy production server |
| `npm run lint` | Kiểm tra lỗi với ESLint |

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Hãy tạo Pull Request hoặc Issue nếu bạn có ý tưởng cải thiện.

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

Made with ❤️ by [honhatphi](https://github.com/honhatphi)
