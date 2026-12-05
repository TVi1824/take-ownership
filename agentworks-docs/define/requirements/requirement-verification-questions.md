# Requirement Verification Questions

Yêu cầu đã rõ từ `docs/requirements.md`. Dưới đây là một số điểm cần xác nhận nhanh trước khi build.

---

## Question 1
Mức độ chi tiết của Requirements Analysis?

A) Lean - yêu cầu đã rõ trong docs/requirements.md, chỉ cần ghi lại intent check, build ngay

B) Balanced - cần phân tích thêm functional/non-functional requirements

C) Other (please describe after [Response]: tag below)

[Response]: A

---

## Question 2
Có cần build phần "Extras, if there's time" không?

A) Không - chỉ build phần bắt buộc: store, cart, checkout, admin products, admin orders

B) Có - build extras nếu còn thời gian (sort, cart persist, validation, delete product, order status, order lookup, admin overview)

C) Other (please describe after [Response]: tag below)

[Response]: B

---

## Question 3
Thứ tự ưu tiên khi build?

A) Đúng theo đề: skeleton → home page → product page → cart → checkout → admin products → admin orders

B) Thứ tự khác

C) Other (please describe after [Response]: tag below)

[Response]: A

---

## Question 4
Ngôn ngữ giao diện (UI labels)?

A) Tiếng Anh cho labels (category, grade, status), tiếng Việt cho tên sản phẩm/mô tả

B) Toàn bộ tiếng Việt

C) Toàn bộ tiếng Anh

D) Other (please describe after [Response]: tag below)

[Response]: A

---

## Question: Security Addons
Có áp dụng Security Essentials addon rules không?

A) Yes - áp dụng SEC rules (phù hợp production)

B) No - bỏ qua SEC rules (phù hợp prototype/hackathon)

X) Other (please describe after [Response]: tag below)

[Response]: B

---

## Question: Property Testing Addon
Có áp dụng Property Testing (PROPTEST) rules không?

A) Yes - áp dụng PROPTEST rules

B) Partial - chỉ cho pure functions và serialization

C) No - bỏ qua PROPTEST rules (phù hợp CRUD đơn giản)

X) Other (please describe after [Response]: tag below)

[Response]: C

---
