# MCU Chronicle

Ứng dụng React và Vite để tra cứu dòng thời gian, nhân vật và các thực tại Marvel bằng tiếng Việt.

## Cấu trúc mã nguồn

- `src/main.jsx` khởi động ứng dụng. `src/app/` quản lý điều hướng, bố cục và CSS toàn cục.
- `src/features/timeline/` chứa giao diện, bộ lọc và cách sắp xếp dòng thời gian.
- `src/features/archives/` chứa kho nhân vật, trang tổ chức, bản đồ đa vũ trụ và trang nguồn tham khảo.
- `src/features/records/` chứa cửa sổ hồ sơ, nội dung theo từng loại và liên kết chia sẻ.
- `src/features/search/` chứa tra cứu toàn bộ kho hồ sơ.
- `src/shared/` chứa các thành phần giao diện, hook và hàm dùng chung.
- `src/data/` chứa dữ liệu và mã đọc dữ liệu theo nhóm `events/`, `characters/`, `organizations/` và `media/`, cùng bảng thuật ngữ và danh sách nguồn.
- `scripts/` chứa công cụ kiểm tra dữ liệu và bổ sung ảnh từ TMDB.

## Chạy trên máy

```sh
npm ci
npm run dev
```

Chạy `npm run validate` để kiểm tra dữ liệu và `npm run build` để tạo bản production.
