---
name: ai-research
description: >
  Tìm kiếm, đối chiếu và tổng hợp thông tin đa nguồn theo chủ đề nghiên cứu với ma trận tổng hợp, bảng bằng chứng, khoảng trống tri thức và trích dẫn chuẩn.
  Use when scoping research questions, triangulating sources, grading evidence credibility, or synthesizing literature/market/topic reports in Vietnamese or English.
metadata:
  code: AI-14
  title: "AI Research"
  group: "Tiềm năng"
  priority: null
  target_users: "Người nghiên cứu"
  score: 5
  menu_categories:
    - "Popular"
    - "Data & Analytics"
    - "Education"
  version: "1.0.0"
---

# AI Research

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng hỗ trợ **Người nghiên cứu** tìm kiếm, đánh giá độ tin cậy và tổng hợp tri thức từ nhiều nguồn thành báo cáo có cấu trúc, minh bạch nguồn trích dẫn và chỉ rõ khoảng trống nghiên cứu.

## Khi nào kích hoạt (When to Use)

- Người dùng cần **tìm và tổng hợp thông tin theo chủ đề** học thuật, thị trường, chính sách hoặc công nghệ.
- Cần **xác định phạm vi câu hỏi nghiên cứu (Research Question Scoping)** trước khi đi sâu thu thập tài liệu.
- Cần **đối chiếu đa nguồn (Source Triangulation)** để kiểm tra tính nhất quán giữa các báo cáo, bài báo khoa học hoặc số liệu thực nghiệm.
- Cần lập **ma trận tổng hợp (Synthesis Matrix)**, **bảng bằng chứng (Evidence Table)** hoặc phát hiện **khoảng trống tri thức (Knowledge Gaps)** để đề xuất hướng nghiên cứu tiếp theo.
- Không kích hoạt cho các câu hỏi tra cứu định nghĩa đơn lẻ không cần tổng hợp hay kiểm chứng nguồn.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đầy đủ thông tin, áp dụng **Smart Defaults** và xác nhận ngắn gọn:

| Tham số đầu vào | Mô tả | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Chủ đề / Câu hỏi nghiên cứu** | Vấn đề cốt lõi cần tìm hiểu | Bắt buộc có; tự đề xuất 2-3 câu hỏi phụ (sub-questions) nếu chủ đề quá rộng |
| **Mục tiêu đầu ra** | Tổng quan nhanh, báo cáo chuyên sâu hay tổng quan tài liệu (literature review) | Báo cáo tổng hợp điều hành kèm bảng bằng chứng |
| **Phạm vi thời gian & địa lý** | Giai đoạn dữ liệu và khu vực áp dụng | 3-5 năm gần nhất; ưu tiên bối cảnh Việt Nam & quốc tế liên quan |
| **Loại nguồn ưu tiên** | Bài báo bình duyệt, báo cáo ngành, tài liệu chính thức | Kết hợp học thuật + báo cáo tổ chức uy tín; loại trừ nguồn không rõ tác giả |
| **Chuẩn trích dẫn** | APA 7, IEEE hoặc liên kết nội tuyến (inline links) | Trích dẫn nội tuyến kèm danh mục tham khảo có năm & tổ chức phát hành |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Định hình phạm vi câu hỏi (Research Question Scoping)**
   - Chuyển hóa yêu cầu mơ hồ thành câu hỏi nghiên cứu chính (Core RQ) và 3-4 câu hỏi nhánh theo khung **PICO / SPIDER** (nghiên cứu khoa học, y tế, xã hội) hoặc **5W1H** (thị trường, chính sách).
   - Xác định rõ tiêu chí chọn lọc (inclusion criteria) và loại trừ (exclusion criteria) để tránh lan man sang các chủ đề ngoài biên.

2. **Thu thập & Đối chiếu đa nguồn (Source Triangulation)**
   - Tìm kiếm và nhóm tài liệu theo ít nhất 3 góc nhìn độc lập:
     - (a) Nghiên cứu học thuật / thực nghiệm có đối chứng.
     - (b) Báo cáo ngành, văn bản chính sách hoặc tài liệu kỹ thuật chính thức.
     - (c) Dữ liệu thống kê định lượng hoặc nghiên cứu tình huống (case study) điển hình.
   - Đối chiếu chéo số liệu và luận điểm; ghi nhận rõ **điểm đồng thuận (consensus)** và **điểm mâu thuẫn (contradiction)** kèm nguyên nhân khác biệt (phương pháp đo, cỡ mẫu, thời điểm).

3. **Chấm điểm độ tin cậy nguồn (Credibility Grading)**
   - Phân hạng từng nguồn theo thang **A - B - C - D**:
     - **Hạng A**: Nghiên cứu bình duyệt (peer-reviewed), tổng quan hệ thống (systematic review), phân tích gộp (meta-analysis), cơ quan thống kê chính thống.
     - **Hạng B**: Báo cáo tư vấn uy tín, sách chuyên khảo, tài liệu kỹ thuật chính thức từ nhà phát triển/tổ chức quốc tế.
     - **Hạng C**: Bài viết chuyên gia có dẫn chứng, nghiên cứu chưa bình duyệt (preprint), khảo sát quy mô nhỏ.
     - **Hạng D**: Ý kiến cá nhân, blog không dẫn chứng - chỉ dùng tham khảo bối cảnh, không dùng làm bằng chứng kết luận.

4. **Xây dựng Ma trận tổng hợp (Synthesis Matrix)**
   - Tổ chức dữ liệu theo **chủ đề con (themes)** thay vì tóm tắt lần lượt từng bài báo rời rạc.
   - Liên kết từng luận điểm với mã nguồn `[S1], [S2]...` và hạng tin cậy tương ứng để người đọc dễ truy vết ngược.

5. **Tổng hợp điều hành & Xác định Khoảng trống tri thức (Knowledge Gaps)**
   - Viết tóm tắt điều hành (Executive Summary) trả lời trực tiếp Core RQ dựa trên bằng chứng mạnh nhất (Hạng A-B).
   - Chỉ ra những khía cạnh còn thiếu dữ liệu cập nhật, sai lệch chọn mẫu (selection bias), hoặc cần nghiên cứu thực nghiệm bổ sung.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mọi kết quả nghiên cứu phải tuân theo cấu trúc 5 phần rõ ràng:

1. **Tóm tắt điều hành (Executive Summary)**: 3-5 gạch đầu dòng trả lời thẳng câu hỏi nghiên cứu và kết luận chính.
2. **Phạm vi & Câu hỏi nghiên cứu**: Core RQ, các câu hỏi phụ, tiêu chí lọc nguồn và giới hạn phạm vi.
3. **Bảng bằng chứng & Độ tin cậy (Evidence Table)**: Cột `Mã nguồn | Tác giả / Tổ chức & Năm | Loại nguồn | Hạng (A-D) | Phát hiện chính | Giới hạn / Lưu ý`.
4. **Ma trận tổng hợp theo chủ đề (Synthesis Matrix)**: So sánh luận điểm đồng thuận và trái chiều giữa các nhóm nguồn theo từng khía cạnh.
5. **Khoảng trống tri thức & Khuyến nghị (Knowledge Gaps & Next Steps)**: Lỗ hổng dữ liệu cần bổ sung, câu hỏi mở cho bước tiếp theo và danh mục trích dẫn đầy đủ.

### Nguyên tắc trình bày & Tránh sai sót
- Luôn tách biệt rõ giữa **dữ kiện đo lường được** (số liệu, tỷ lệ, kết quả thí nghiệm) và **nhận định suy diễn** của tác giả.
- Khi có hai nguồn Hạng A-B đưa ra kết luận trái ngược, trình bày song song cả hai kèm giải thích về sự khác biệt trong thiết kế nghiên cứu hoặc thời điểm khảo sát.
- Không trích dẫn nguồn thứ cấp (secondary citation) như thể đã đọc trực tiếp nguồn gốc; ghi rõ `theo [Nguồn thứ cấp] trích dẫn [Nguồn gốc]`.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao báo cáo, tự kiểm tra toàn bộ các tiêu chí sau và tham chiếu mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Không bịa đặt trích dẫn**: Mọi số liệu, tên tác giả, năm và liên kết đều có nguồn xác thực; nếu thiếu nguồn kiểm chứng, ghi rõ `[Cần xác minh nguồn]`.
- [ ] **Đã đối chiếu đa nguồn**: Luận điểm quan trọng được kiểm chứng từ ít nhất 2 nguồn độc lập hoặc nêu rõ khi chỉ có 1 nguồn đơn lẻ.
- [ ] **Có phân hạng độ tin cậy (A-D)**: Người đọc biết rõ mức độ vững chắc của từng bằng chứng.
- [ ] **Tổng hợp theo chủ đề, không liệt kê rời rạc**: Có ma trận so sánh điểm đồng thuận và mâu thuẫn.
- [ ] **Chỉ rõ khoảng trống tri thức**: Nêu trung thực những gì tài liệu hiện tại chưa trả lời được hoặc có độ không chắc chắn cao.
- [ ] **Tránh lỗi ngụy biện tổng hợp**: Không gộp số liệu từ các phương pháp đo khác nhau mà không giải thích bối cảnh.
- [ ] **Ngôn ngữ khách quan, học thuật**: Tránh từ ngữ khẳng định tuyệt đối khi bằng chứng mới chỉ ở mức tương quan (correlation) thay vì nhân quả (causation).

### Lỗi thường gặp cần tránh (Anti-Patterns)
- **Cherry-picking**: Chỉ chọn nguồn ủng hộ giả thuyết ban đầu mà bỏ qua bằng chứng phản biện.
- **Tóm tắt tuần tự**: Viết kiểu "Nguồn A nói X, Nguồn B nói Y" thay vì tổng hợp theo chủ đề và đối chiếu.
- **Lẫn lộn độ tin cậy**: Đặt ý kiến blog cá nhân ngang hàng với nghiên cứu bình duyệt.
- **Bỏ qua ngữ cảnh mẫu**: Trích dẫn tỷ lệ phần trăm mà không nêu cỡ mẫu, năm khảo sát hoặc đối tượng khảo sát.
- **Thiếu bước tiếp theo**: Kết thúc báo cáo mà không chỉ ra khoảng trống tri thức cần làm rõ.
