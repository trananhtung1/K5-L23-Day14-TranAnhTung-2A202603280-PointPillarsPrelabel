# Báo cáo Day 14 — Trần Anh Tùng — 2A202603280


- Mã học viên dùng với `--student`: `2A202603280`
- `seed_tag` trong `frames_A.txt`: `385f4e19d8`

## 1. Dự đoán trước sweep (bước 5b)

Ghi **trước** khi chạy `scripts/pp_sweep.py`, rồi commit và push ngay (lịch sử commit là bằng chứng thời điểm viết). Không sửa phần này sau khi có kết quả.

- Tham số tôi nghĩ giảm công sửa nhiều nhất: tăng `score_thr` (ngưỡng độ tin cậy).
- Vì sao (nhìn ảnh BEV tập A: box thừa nhiều hay box sót nhiều?): khi sửa tập A, tôi phải xóa khá nhiều box thừa, hoặc vẽ lại hoàn toàn những box sai lớp. Box bị sót thì khá hiếm, chủ yếu là thiếu Truck và Bus. Vì vậy tôi nghĩ tăng `score_thr` để lọc bớt box có độ tin cậy thấp sẽ giảm số box phải xóa.

## 2. Tập A: sửa tay và tune

| Cấu hình | Xóa | Thêm | Sửa | Chi phí |
|---|---:|---:|---:|---:|
| Gốc | 48 | 11 | 9 | 29.9 |
| `best_config.json` | 21 | 15 | 9 | 25.8 |

- Tham số đã đổi trong `best_config.json`: `score_thr` 0.1 → 0.4 (giữ `min_points=0`). Với `score_thr=0.4`, `min_points` = 0, 5, 10 cho cùng chi phí 25.8.
- Kết quả leave-one-out (dán các dòng `scripts/pp_sweep.py` in ra):

  ```
  s01f24: cấu hình chọn {'score_thr': '0.5', 'min_points': '0'} → 13.7 (tốt nhất có thể 12.8)
  s03f47: cấu hình chọn {'score_thr': '0.1', 'min_points': '10'} → 10.4 (tốt nhất có thể 7.3)
  s04f36: cấu hình chọn {'score_thr': '0.4', 'min_points': '0'} → 5.7 (tốt nhất có thể 4.8)
  ```
- Cấu hình có ổn định trên từng frame không? Vì sao tôi vẫn chọn (hoặc không chọn) nó: ...

## 3. Trước/sau (bước 8)

![so sánh](../../d14_2A202603280/compare/s03f47.jpg)

- `scripts/pp_compare.py` báo giảm 14% công sửa trên tập A (29.9 → 25.8 trên 3 frame). Theo frame: s01f24 13.3 → 12.8, s03f47 11.0 → 7.3, s04f36 5.6 → 5.7.
- Dự đoán ở mục 1 đúng hay sai? Giải thích bằng số box xóa/thêm/sửa: ...

## 4. Tập B

Số đo từ `scripts/pp_prelabel.py --frames d14_2A202603280/frames_B.txt --config d14_2A202603280/best_config.json --gt d14_2A202603280/ref_B.json`:

| Xóa | Thêm | Sửa | Chi phí |
|---:|---:|---:|---:|
| | | | |

- Loại box tốn công sửa nhất ở tập B: ...

## 5. Giới hạn

- Nêu ít nhất 2 giới hạn (ví dụ: chỉ 3 frame tune; model KITTI không có Truck/Bus; chi phí là công thức, chưa phải thời gian sửa thật): ...
