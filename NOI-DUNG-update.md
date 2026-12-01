# Kiểm kê nội dung — Website lptech

**Cập nhật:** 21/11/2026 (bản v2, thay bản 28/07/2026)
**Luật nền:** viết nội dung trước, code trang sau (`CLAUDE.md`). Trang nào chưa có nội dung thật thì chưa dựng giao diện.
**Luật thứ hai:** không bịa số, không bịa case study, không testimonial ẩn danh (`design.md` §8). Ô trống có nhãn tốt hơn con số giả.

**Thay đổi so với bản 28/07/2026:** đổi định vị sang “website là tài sản” (tham khảo ximitech.vn, xem mục 0), thêm tầng vận hành hằng tháng và trang bảo hành – bàn giao, thêm hai câu hỏi cho chủ dự án (2.7 và 2.8). Trang nào đã xong vẫn giữ nguyên trạng thái, trừ những dòng đánh dấu 🔄 (cần viết lại hoặc bổ sung).

---

## 0. Hướng nội dung v2

### 0.1 Định vị

Một ý chạy xuyên suốt mọi trang: website là tài sản của doanh nghiệp. Làm xong và bàn giao chưa phải hết việc. Nó cần người giữ cho chạy ổn, người sửa khi hỏng, và người giúp nó mang khách về.

Nháp một câu, chưa duyệt, theo giọng chủ doanh nghiệp: *“Website là thứ bạn sở hữu, có người giữ cho nó chạy, và nó mang khách về.”* Vế “bạn sở hữu” chỉ được dùng sau khi 2.8 có câu trả lời.

### 0.2 Mô hình hai tầng

- **Tầng 1 — Setup:** trả một lần, dựng nền móng. Bốn dịch vụ hiện có (landing page, website doanh nghiệp, website bán hàng, web app) nằm ở tầng này.
- **Tầng 2 — Vận hành hằng tháng:** số gói và việc của từng gói do chủ dự án quyết (2.7). Khung tham khảo của ximitech.vn gồm ba mức: giữ gìn, phát triển, tăng trưởng doanh thu. lptech chỉ nên ghi những gói đủ người làm thật. Hai gói làm tốt hơn ba gói chỉ có trên giấy.

### 0.3 Mượn gì, không mượn gì

| Mượn (khung) | Không mượn |
|---|---|
| Định vị “website là tài sản” | Con số dự án của họ (hơn 150 dự án, 44 dự án công khai, 19 nhóm ngành). lptech chưa có dự án bàn giao |
| Mô hình hai tầng Setup + vận hành | Thời hạn bảo hành “5 năm” và “trọn đời”. Mỗi cam kết do chủ dự án tự quyết ở 2.8 |
| Một trang riêng về bảo hành và bàn giao | Câu chữ. Mọi nội dung viết lại hoàn toàn theo giọng lptech (mục 3) |
| Pháp nhân đầy đủ ở chân trang mọi trang | Việc không nêu giá. lptech giữ hướng công bố khoảng giá (2.1) |
| Mỗi dự án một trang: bài toán → việc đã làm → kết quả | |

---

## 1. Tình trạng từng trang

| Trang | Nội dung | Ghi chú |
|---|---|---|
| `/vi` trang chủ — hero | 🔄 Viết lại | Bản cũ đã xong nhưng chưa nói “tài sản”. Chưa dùng cam kết sở hữu cho tới khi có 2.8 |
| `/vi` — Vì sao chọn lptech | ✅ Xong | 5 thẻ, mỗi thẻ trả lời một nỗi lo cụ thể. Gộp luôn khối cam kết cũ |
| `/vi` — Vì sao chọn lptech, thẻ thứ 6 | ⏳ Chưa viết | Thẻ về sở hữu và bàn giao. Chờ 2.8 |
| `/vi` — lưới dịch vụ | ↪ Chuyển sang `/vi/dich-vu` | Chốt 28/07/2026. Component `ServiceGrid` giữ nguyên để dùng ở trang đó |
| `/vi` — quy trình | ✅ Xong | |
| `/vi` — CTA cuối | ✅ Xong | Thiếu số điện thoại thật |
| `/vi` — con số / logo khách | ✅ Không làm nữa | Chưa có số thật; khối “Vì sao chọn lptech” đã gánh vai trò tạo tin cậy ở vị trí này |
| `/vi` — case study nổi bật | ⛔ **Chặn** | Chưa có số thật, chưa có dự án bàn giao. Cần 2.5 |
| `/vi` — testimonial | ⛔ **Chặn** | Chưa có lời khen thật, không dùng ẩn danh |
| `/vi/dich-vu` tổng quan | ✅ Xong | Có khối “chọn thế nào cho đúng” |
| `/vi/dich-vu` — khối “Vận hành hằng tháng” | ⏳ Chưa viết | Chờ 2.7 |
| `/vi/dich-vu/[slug]` × 4 | ✅ Xong | Thân bài + FAQ 5–6 câu mỗi dịch vụ. Sẽ thêm một đoạn “sau bàn giao” khi có 2.7 |
| `/vi/quy-trinh` | ✅ Xong | Bản đầy đủ, có khối “ba điều bạn đang lo”. Sẽ thêm bước “sau bàn giao” khi có 2.7 và 2.8 |
| `/vi/lien-he` | ✅ Xong | Gồm nhãn form và chuỗi lỗi |
| `/vi/bao-gia` | ✅ Xong | |
| `/vi/bang-gia` | ⛔ **Chặn** | Cần khoảng giá thật cho Setup và (nếu có) vận hành hằng tháng — mục 2.1 và 2.7 |
| `/vi/bao-hanh-ban-giao` (trang mới) | ⛔ **Chặn** | Cần 2.8. Nội dung: ai sở hữu gì, bàn giao những gì, bảo hành bao lâu, lỗi nào được sửa miễn phí |
| `/vi/ve-chung-toi` | ⛔ **Chặn** | Cần thông tin thật về công ty và đội ngũ |
| `/vi/du-an` + chi tiết | ⛔ **Chặn** | Chưa có dự án bàn giao |
| `/vi/blog` + 4 bài | ⏳ Chưa viết | Sprint 4. Đề tài đã chốt ở kế hoạch §4.3 |
| `/chinh-sach-bao-mat` | ⏳ Chưa viết | Cần thông tin pháp nhân trước |
| `/dieu-khoan` | ⏳ Chưa viết | Như trên |

---

## 2. Tám thứ chỉ chủ dự án trả lời được

Đây là toàn bộ chỗ đang chặn. Không có chúng thì không viết tiếp được, và **không được đoán thay**.

### 2.1 Khoảng giá cho từng dịch vụ — ưu tiên cao

Trang `/vi/bang-gia` là lợi thế cạnh tranh lớn nhất của dự án: gần như mọi đối thủ trong nước giấu giá sau câu “liên hệ để được báo giá”. Trang chi phí của ximitech.vn, site tham khảo của bản v2, cũng không nêu một con số nào. Trang này còn là trang đích của nhóm từ khoá số 2 trong chiến lược SEO (“chi phí làm phần mềm quản lý”, “giá thiết kế website bán hàng”) — nhóm mà kế hoạch gọi là **mỏ vàng bị bỏ quên** vì người tìm nó đang ở cuối phễu.

Cần một khoảng cho mỗi dịch vụ, dạng “từ X đến Y”, kèm mô tả cái gì làm giá chạy từ X lên Y:

| Dịch vụ | Khoảng giá Setup (một lần) | Cái gì đẩy giá lên |
|---|---|---|
| Landing page | ? | |
| Website doanh nghiệp | ? | |
| Website bán hàng | ? | |
| Web app theo yêu cầu | ? | |

Nếu 2.7 có gói vận hành, cần thêm một bảng cho tầng 2:

| Gói vận hành | Khoảng phí mỗi tháng | Cái gì đẩy phí lên |
|---|---|---|
| ? | ? | |

Khoảng rộng cũng được — rộng còn hơn không có. Mục đích không phải báo giá chính xác, mà là lọc bớt khách không đủ ngân sách trước khi cả hai mất thời gian gặp nhau.

### 2.2 Thông tin liên hệ thật

Số điện thoại · số Zalo · email nhận lead · địa chỉ văn phòng · giờ làm việc.

Hiện đang là `tel:+84000000000` có đánh dấu TODO trong mã nguồn.

### 2.3 Thông tin pháp nhân

Tên công ty đầy đủ trên giấy phép · mã số thuế · địa chỉ đăng ký · người đại diện.

Bắt buộc cho trang chính sách bảo mật theo **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP**. Không có thì không viết được trang pháp lý, mà không có trang pháp lý thì không được thu thập thông tin qua form.

Cùng bộ thông tin này sẽ được ghi ở chân trang của mọi trang (tên công ty, mã số thuế, địa chỉ đăng ký).

### 2.4 Đội ngũ

Bao nhiêu người · làm nghề bao lâu · ảnh thật.

`design.md` §6.2 nói rõ: ảnh team thật hơn hẳn stock. Chưa có ảnh thì để trống, đừng dùng ảnh “doanh nhân bắt tay”.

### 2.5 Ba dự án làm case study

Kế hoạch §3.1 nói **3 case study viết tử tế giá trị hơn 15 case study sơ sài**. Chưa có dự án khách hàng thì dùng dự án nội bộ, dự án làm cho người quen, hoặc pet project — miễn là ghi rõ bối cảnh.

Mỗi dự án cần: khách là ai (hoặc mô tả ẩn danh có bối cảnh) · vấn đề họ gặp · mình làm gì · **một con số kết quả thật** · ảnh giao diện.

Mỗi dự án có một trang riêng, kể theo thứ tự bài toán, việc đã làm, kết quả. Ximitech.vn tổ chức như vậy với 44 dự án công khai; lptech chỉ cần 3 trang, và 3 trang thật mạnh hơn 44 trang không kiểm chứng được.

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

### 2.7 Vận hành hằng tháng — mới ở bản v2

**Câu hỏi quyết định:** lptech có nhận vận hành website hằng tháng không, hay vẫn làm xong rồi bàn giao?

Nếu có, cần trả lời:

- Mấy gói. Mỗi gói làm những việc gì, ghi cụ thể (sao lưu, cập nhật nội dung, báo cáo hằng tháng, SEO, quảng cáo…).
- Ai làm, và khách nhận báo cáo qua kênh nào, tần suất nào.
- Thời gian phản hồi khi website gặp sự cố.
- Phí mỗi tháng (điền vào bảng ở 2.1).

Nếu không: bỏ khối vận hành khỏi mọi trang, giữ định vị “tài sản” với phần sở hữu và bảo hành.

Quyết định này đổi mô hình giá và bốn trang (`/vi/dich-vu`, `/vi/dich-vu/[slug]`, `/vi/quy-trinh`, `/vi/bang-gia`), nên cần trả lời đầu tiên.

### 2.8 Cam kết sở hữu và bảo hành — mới ở bản v2

Đây là cam kết pháp lý, không đoán thay được. Cần một câu trả lời cho mỗi dòng:

| Câu hỏi | Trả lời |
|---|---|
| Khách sở hữu những gì: giao diện, nội dung, mã nguồn? | ? |
| Mã nguồn giao cho khách hay lptech giữ? Nếu giao thì giao khi nào, qua biên bản nào? | ? |
| Tên miền và hosting đứng tên ai? | ? |
| Bảo hành bao lâu, tính từ lúc nào? | ? |
| Lỗi nào sửa miễn phí, lỗi nào tính phí? | ? |
| Chỉnh sửa nhỏ sau bàn giao: có miễn phí không, tối đa mấy lần? | ? |

Chỉ ghi cam kết lptech giữ được. Một năm bảo hành giữ đúng tốt hơn “trọn đời” hứa suông.

---

## 3. Nguyên tắc giọng viết

Rút từ kế hoạch §4.3 và `design.md` §8, để nội dung viết sau vẫn cùng một giọng.

**Người đọc là chủ doanh nghiệp, không phải lập trình viên.** Họ không quan tâm stack, họ quan tâm sau ba tháng có đỡ hơn không.

- Nói kết quả vận hành, không nói công nghệ. Được: *“nhân viên kho không phải nhập lại số liệu hai lần”*. Không: *“chúng tôi dùng Next.js và Postgres”*.
- Câu ngắn. Ví dụ cụ thể. Từ chuyên môn nào không giải thích được thì bỏ.
- Nếu một đoạn không nói được nó tiết kiệm bao nhiêu giờ hoặc tránh được lỗi gì, đoạn đó nên bị cắt.
- **Dám nói thẳng cả khi bất lợi.** Nội dung hiện tại có mấy chỗ như vậy: landing page thì nói rõ “chúng tôi không rẻ hơn freelancer 3 triệu”; website doanh nghiệp thì nói “nó không tự tạo ra khách”. Đây không phải sơ suất — với người mua đang sợ bị hét giá, thừa nhận giới hạn tạo tin cậy nhanh hơn mọi lời khẳng định.
- **Chữ “tài sản” phải đi kèm việc cụ thể:** ai giữ, ai sửa, mất bao lâu. Khẩu hiệu nào không trả lời được câu “vậy tôi được gì” thì cắt.
- **Cam kết ghi đúng bằng cái đã hứa:** bao nhiêu năm, phạm vi nào. Không viết “trọn đời” nếu không có điều khoản đi kèm.
- Dấu nháy cong (“ ”), gạch ngang dài (—), dấu ba chấm (…).

---

## 4. Thứ tự viết tiếp

1. **Chủ dự án trả lời 2.7** (có vận hành hằng tháng hay không) → chốt mô hình giá và cấu trúc bốn trang.
2. **Mục 2.8** → viết `/vi/bao-hanh-ban-giao`, thẻ thứ 6 ở “Vì sao chọn lptech”, đoạn “sau bàn giao” ở trang quy trình.
3. **Mục 2.1 và 2.2** → viết `/vi/bang-gia` hai tầng, gắn số điện thoại thật.
4. **Mục 2.3** → viết hai trang pháp lý và chân trang → mở khoá form thu thập thông tin.
5. **Mục 2.4** → viết `/vi/ve-chung-toi`.
6. **Mục 2.5** → viết 3 case study → mở khoá ba khối đang trống trên trang chủ.
7. Bốn bài blog, theo thứ tự ưu tiên ở kế hoạch §4.3.

**Làm được ngay, không cần chờ ai:** viết lại hero theo định vị ở mục 0.1 (bỏ vế sở hữu), và dựng khung `/vi/bao-hanh-ban-giao` với các ô trống có nhãn theo bảng 2.8.
