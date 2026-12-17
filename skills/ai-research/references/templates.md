# Templates & Worked Example — AI Research (AI-14)

## Template 1: Khung Xác định Phạm vi & Ma trận Tổng hợp (Scoping & Synthesis Matrix)

```markdown
### 1. Câu hỏi nghiên cứu (Research Scope)
- **Core RQ**: [Câu hỏi nghiên cứu chính]
- **Sub-RQs**:
  1. [Câu hỏi phụ 1 — Thực trạng / Dữ liệu định lượng]
  2. [Câu hỏi phụ 2 — Nguyên nhân / Cơ chế tác động]
  3. [Câu hỏi phụ 3 — Giải pháp / Xu hướng triển khai]
- **Tiêu chí lọc nguồn**: Giai đoạn [YYYY–YYYY], khu vực [Việt Nam / Toàn cầu], ưu tiên nguồn Hạng A–B.

### 2. Ma trận Tổng hợp theo Chủ đề (Synthesis Matrix)
| Chủ đề con (Theme) | Điểm đồng thuận (Consensus) | Điểm khác biệt / Tranh luận | Mã nguồn |
| :--- | :--- | :--- | :--- |
| [Chủ đề 1] | [Luận điểm được nhiều nguồn xác nhận] | [Mâu thuẫn về số liệu/phương pháp] | [S1, S2] |
| [Chủ đề 2] | [Luận điểm chung] | [Góc nhìn khác biệt] | [S2, S3] |
```

## Template 2: Bảng Bằng chứng & Khoảng trống Tri thức (Evidence Table & Knowledge Gaps)

```markdown
### Bảng Bằng chứng & Độ tin cậy
| Mã | Nguồn (Tác giả / Tổ chức, Năm) | Loại nguồn | Hạng | Phát hiện chính | Giới hạn / Sai lệch (Bias) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | [Tên tổ chức/tác giả, năm] | [Peer-reviewed / Báo cáo ngành] | A | [Số liệu/kết luận cốt lõi] | [Cỡ mẫu nhỏ / Chỉ khảo sát đô thị] |
| S2 | [Tên tổ chức/tác giả, năm] | [Báo cáo thị trường] | B | [Số liệu/kết luận cốt lõi] | [Dữ liệu tự khai báo] |
| S3 | [Tên tổ chức/tác giả, năm] | [Preprint / Khảo sát chuyên ngành] | C | [Số liệu/kết luận cốt lõi] | [Chưa qua bình duyệt] |

### Khoảng trống Tri thức (Knowledge Gaps)
- **Thiếu dữ liệu**: [Khía cạnh chưa có số liệu cập nhật sau năm YYYY]
- **Sai lệch phương pháp**: [Các nghiên cứu hiện tại chủ yếu đo ngắn hạn / mẫu hẹp]
- **Cần nghiên cứu tiếp**: [Đề xuất hướng khảo sát hoặc câu hỏi mở]
```

## Worked Example (Ví dụ thực tế): Tác động của AI tạo sinh đến năng suất lập trình viên tại doanh nghiệp vừa và nhỏ

- **Tóm tắt điều hành**:
  - AI tạo sinh giúp rút ngắn đáng kể thời gian viết mã lặp lại (boilerplate) và tạo unit test cơ bản `[S1, S2]`.
  - Tuy nhiên, thời gian review code và sửa lỗi bảo mật có xu hướng tăng nếu thiếu quy trình kiểm thử tự động và rà soát chặt chẽ `[S2]`.
  - Lợi ích rõ rệt nhất ở nhóm lập trình viên có nền tảng vững biết cách kiểm chứng và hiệu chỉnh đầu ra của AI `[S1]`.
- **Bảng bằng chứng rút gọn**:

| Mã | Nguồn | Loại nguồn | Hạng | Phát hiện chính | Giới hạn |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | Peng et al. (2023), Microsoft Research | Thực nghiệm có đối chứng | A | Nhóm dùng AI hoàn thành tác vụ lập trình nhanh hơn ~55% | Thử nghiệm tác vụ ngắn, chưa đo bảo trì dài hạn |
| S2 | Stack Overflow Developer Survey (2024) | Khảo sát ngành toàn cầu | B | >70% lập trình viên dùng hoặc dự định dùng AI; lo ngại về độ chính xác code | Dữ liệu tự báo cáo (self-reported) |

- **Ma trận tổng hợp rút gọn**:
  - *Tốc độ phát triển*: Đồng thuận tăng tốc độ viết code ban đầu `[S1, S2]`.
  - *Chất lượng & Bảo mật*: Tranh luận về chi phí sửa lỗi về sau; thiếu dữ liệu kiểm chứng dài hạn `[S2]`.
- **Khoảng trống tri thức**: Thiếu số liệu định lượng dài hạn (12–24 tháng) về tỷ lệ nợ kỹ thuật (technical debt) tại các doanh nghiệp SME Việt Nam.
- **Đề xuất hướng nghiên cứu tiếp theo**:
  1. Khảo sát so sánh tỷ lệ lỗi production trước và sau khi áp dụng AI code review tại 20–30 đội kỹ thuật SME.
  2. Đo lường hiệu quả kết hợp giữa AI tạo sinh và quy trình kiểm thử tự động (CI/CD).

### Danh mục trích dẫn (References)
- `[S1]` Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). *The Impact of AI on Developer Productivity: Evidence from GitHub Copilot*. Microsoft Research.
- `[S2]` Stack Overflow. (2024). *2024 Stack Overflow Developer Survey — AI Section*.
