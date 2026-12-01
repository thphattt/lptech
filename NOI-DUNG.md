# Kiểm kê nội dung — Website lptech

**Cập nhật:** 28/07/2026
**Luật nền:** viết nội dung trước, code trang sau (`CLAUDE.md`). Trang nào chưa có nội dung thật thì chưa dựng giao diện.
**Luật thứ hai:** không bịa số, không bịa case study, không testimonial ẩn danh (`design.md` §8). Ô trống có nhãn tốt hơn con số giả.

---

## 1. Tình trạng từng trang

| Trang | Nội dung | Ghi chú |
|---|---|---|
| `/vi` trang chủ — hero | ✅ Xong | |
| `/vi` — Vì sao chọn lptech | ✅ Xong | 5 thẻ, mỗi thẻ trả lời một nỗi lo cụ thể. Gộp luôn khối cam kết cũ |
| `/vi` — lưới dịch vụ | ↪ Chuyển sang `/vi/dich-vu` | Chốt 28/07/2026. Component `ServiceGrid` giữ nguyên để dùng ở trang đó |
| `/vi` — quy trình | ✅ Xong | |
| `/vi` — CTA cuối | ✅ Xong | Thiếu số điện thoại thật |
| `/vi` — con số / logo khách | ✅ Không làm nữa | Chưa có số thật; khối "Vì sao chọn lptech" đã gánh vai trò tạo tin cậy ở vị trí này |
| `/vi` — case study nổi bật | ⛔ **Chặn** | Như trên |
| `/vi` — testimonial | ⛔ **Chặn** | Như trên |
| `/vi/dich-vu` tổng quan | ✅ Xong | Có khối "chọn thế nào cho đúng" |
| `/vi/dich-vu/[slug]` × 4 | ✅ Xong | Thân bài + FAQ 5–6 câu mỗi dịch vụ |
| `/vi/quy-trinh` | ✅ Xong | Bản đầy đủ, có khối "ba điều bạn đang lo" |
| `/vi/lien-he` | ✅ Xong | Gồm nhãn form và chuỗi lỗi |
| `/vi/bao-gia` | ✅ Xong | |
| `/vi/bang-gia` | ⛔ **Chặn** | Cần khoảng giá thật — xem mục 2 |
| `/vi/ve-chung-toi` | ⛔ **Chặn** | Cần thông tin thật về công ty và đội ngũ |
| `/vi/du-an` + chi tiết | ⛔ **Chặn** | Chưa có dự án bàn giao |
| `/vi/blog` + 4 bài | ⏳ Chưa viết | Sprint 4. Đề tài đã chốt ở kế hoạch §4.3 |
| `/chinh-sach-bao-mat` | ⏳ Chưa viết | Cần thông tin pháp nhân trước |
| `/dieu-khoan` | ⏳ Chưa viết | Như trên |

---

## 2. Sáu thứ chỉ chủ dự án trả lời được

Đây là toàn bộ chỗ đang chặn. Không có chúng thì không viết tiếp được, và **không được đoán thay**.

### 2.1 Khoảng giá cho từng dịch vụ — ưu tiên cao nhất

Trang `/vi/bang-gia` là lợi thế cạnh tranh lớn nhất của dự án: gần như mọi đối thủ trong nước giấu giá sau câu "liên hệ để được báo giá". Nó cũng là trang đích của nhóm từ khoá số 2 trong chiến lược SEO ("chi phí làm phần mềm quản lý", "giá thiết kế website bán hàng") — nhóm mà kế hoạch gọi là **mỏ vàng bị bỏ quên** vì người tìm nó đang ở cuối phễu.

Cần một khoảng cho mỗi dịch vụ, dạng "từ X đến Y", kèm mô tả cái gì làm giá chạy từ X lên Y:

| Dịch vụ | Khoảng giá | Cái gì đẩy giá lên |
|---|---|---|
| Landing page | ? | |
| Website doanh nghiệp | ? | |
| Website bán hàng | ? | |
| Web app theo yêu cầu | ? | |

Khoảng rộng cũng được — rộng còn hơn không có. Mục đích không phải báo giá chính xác, mà là lọc bớt khách không đủ ngân sách trước khi cả hai mất thời gian gặp nhau.

### 2.2 Thông tin liên hệ thật

Số điện thoại · số Zalo · email nhận lead · địa chỉ văn phòng · giờ làm việc.

Hiện đang là `tel:+84000000000` có đánh dấu TODO trong mã nguồn.

### 2.3 Thông tin pháp nhân

Tên công ty đầy đủ trên giấy phép · mã số thuế · địa chỉ đăng ký · người đại diện.

Bắt buộc cho trang chính sách bảo mật theo **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP**. Không có thì không viết được trang pháp lý, mà không có trang pháp lý thì không được thu thập thông tin qua form.

### 2.4 Đội ngũ

Bao nhiêu người · làm nghề bao lâu · ảnh thật.

`design.md` §6.2 nói rõ: ảnh team thật hơn hẳn stock. Chưa có ảnh thì để trống, đừng dùng ảnh "doanh nhân bắt tay".

### 2.5 Ba dự án làm case study

Kế hoạch §3.1 nói **3 case study viết tử tế giá trị hơn 15 case study sơ sài**. Chưa có dự án khách hàng thì dùng dự án nội bộ, dự án làm cho người quen, hoặc pet project — miễn là ghi rõ bối cảnh.

Mỗi dự án cần: khách là ai (hoặc mô tả ẩn danh có bối cảnh) · vấn đề họ gặp · mình làm gì · **một con số kết quả thật** · ảnh giao diện.

Không có case study là chỗ yếu nhất của toàn site. Việc đầu tiên khách nghiêm túc làm trên trang dịch vụ là bấm xem dự án.

### 2.6 Xác nhận thời gian đang công bố

Các con số này đang hiện trên trang chủ, tôi ước lượng chứ chưa được duyệt:

| Dịch vụ | Đang ghi |
|---|---|
| Landing page | 1–2 tuần |
| Website doanh nghiệp | 3–6 tuần |
| Website bán hàng | 5–9 tuần |
| Web app theo yêu cầu | 8–16 tuần |

Cam kết sai thời gian ngay trên trang chủ là cách mất uy tín nhanh nhất.

---

## 3. Nguyên tắc giọng viết

Rút từ kế hoạch §4.3 và `design.md` §8, để nội dung viết sau vẫn cùng một giọng.

**Người đọc là chủ doanh nghiệp, không phải lập trình viên.** Họ không quan tâm stack, họ quan tâm sau ba tháng có đỡ hơn không.

- Nói kết quả vận hành, không nói công nghệ. Được: *"nhân viên kho không phải nhập lại số liệu hai lần"*. Không: *"chúng tôi dùng Next.js và Postgres"*.
- Câu ngắn. Ví dụ cụ thể. Từ chuyên môn nào không giải thích được thì bỏ.
- Nếu một đoạn không nói được nó tiết kiệm bao nhiêu giờ hoặc tránh được lỗi gì, đoạn đó nên bị cắt.
- **Dám nói thẳng cả khi bất lợi.** Nội dung hiện tại có mấy chỗ như vậy: landing page thì nói rõ "chúng tôi không rẻ hơn freelancer 3 triệu"; website doanh nghiệp thì nói "nó không tự tạo ra khách". Đây không phải sơ suất — với người mua đang sợ bị hét giá, thừa nhận giới hạn tạo tin cậy nhanh hơn mọi lời khẳng định.
- Dấu nháy cong (" "), gạch ngang dài (—), dấu ba chấm (…).

---

## 4. Thứ tự viết tiếp

1. **Chủ dự án trả lời mục 2.1 và 2.2** → viết `/vi/bang-gia`, gắn số điện thoại thật
2. **Mục 2.3** → viết hai trang pháp lý → mở khoá form thu thập thông tin
3. **Mục 2.4** → viết `/vi/ve-chung-toi`
4. **Mục 2.5** → viết 3 case study → mở khoá ba khối đang trống trên trang chủ
5. Bốn bài blog, theo thứ tự ưu tiên ở kế hoạch §4.3
