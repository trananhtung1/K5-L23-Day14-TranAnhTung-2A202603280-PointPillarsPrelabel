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
- Cấu hình chưa ổn định hoàn toàn trên từng frame. Leave-one-out chọn ba cấu hình khác nhau; đặc biệt ở `s03f47`, cấu hình chọn từ hai frame còn lại có chi phí 10.4, trong khi tốt nhất riêng frame này là 7.3. Tôi vẫn chọn `score_thr=0.4, min_points=0` vì đây là cấu hình có tổng chi phí thấp nhất trên cả ba frame (đồng hạng với `min_points=5,10`), đồng thời không dùng `min_points` để tránh lọc thêm các vật thể có ít điểm LiDAR. Kết quả này chỉ là lựa chọn thực dụng trên tập tune nhỏ, không chứng minh cấu hình sẽ tối ưu trên dữ liệu khác.

## 3. Trước/sau (bước 8)

![so sánh](../../d14_2A202603280/compare/s03f47.jpg)

- `scripts/pp_compare.py` báo giảm 14% công sửa trên tập A (29.9 → 25.8 trên 3 frame). Theo frame: s01f24 13.3 → 12.8, s03f47 11.0 → 7.3, s04f36 5.6 → 5.7.
- Dự đoán ở mục 1 đúng một phần. Khi tăng `score_thr` từ 0.1 lên 0.4, số box phải xóa giảm mạnh từ 48 xuống 21, đúng với dự đoán rằng ngưỡng điểm cao hơn sẽ loại bớt box thừa. Đổi lại, số box phải thêm tăng từ 11 lên 15; số box phải sửa giữ nguyên là 9. Tổng chi phí vẫn giảm từ 29.9 xuống 25.8 (14%), nên lợi ích giảm 27 lượt xóa lớn hơn phần chi phí của 4 box bị sót thêm.

## 4. Tập B

Số đo từ `scripts/pp_prelabel.py --frames d14_2A202603280/frames_B.txt --config d14_2A202603280/best_config.json --gt d14_2A202603280/ref_B.json`:

| Xóa | Thêm | Sửa | Chi phí |
|---:|---:|---:|---:|
| 82 | 16 | 12 | 46.6 |

- Tôi đã rà và Save đủ 12 frame trên CVAT rồi xuất lại `ref_B.json`. Box thừa (phải xóa) là loại tốn công nhất theo tổng trọng số: 82 lượt xóa tương ứng 24.6 điểm chi phí; tiếp theo là 16 lượt thêm tương ứng 16.0 và 12 lượt sửa tương ứng 6.0. Đây là chi phí theo công thức của bài lab, không phải thời gian thao tác thực tế.

## 5. Giới hạn

- Tập tune chỉ có 3 frame nên cấu hình tốt nhất dễ phụ thuộc vào đúng các cảnh đã chọn; kết quả leave-one-out khác nhau giữa các frame cũng cho thấy độ ổn định còn hạn chế.
- PointPillars được huấn luyện trên KITTI và không có lớp Truck/Bus. Quy tắc đổi lớp theo kích thước chỉ là heuristic, nên vẫn có thể nhầm lớp hoặc bỏ sót các xe lớn trong dữ liệu VF.
- Chi phí `0.3·xóa + 1.0·thêm + 0.5·sửa` là một thước đo quy ước, không phải số phút hay số giờ gán nhãn thực tế; vì vậy mức giảm 14% chỉ áp dụng cho công thức này trên 3 frame tập A.
