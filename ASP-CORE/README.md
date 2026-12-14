# 88232020201_HoThuHang – Website Cửa Hàng Trực Tuyến (ASP.NET Core MVC)

## 1. Thông tin bài thực hành
- **Sinh viên thực hiện:** Hồ Thu Hằng
- **MSSV:** 88232020201
- **Mã dự án:** `88232020201_HoThuHang`
- **Nền tảng & công nghệ:** ASP.NET Core MVC, Entity Framework Core, Razor Views, Bootstrap/CSS, SQL Server
- **Website triển khai:** http://uehptudw88232020201.somee.com
- **Repository GitHub:** https://github.com/soppipeo2k22/ecommerce-ui-improvement
- **Thư mục bài làm:** `ASP-CORE/`

## 2. Môi trường thực hiện
- **Hệ điều hành:** Windows 10 / Windows 11 (64-bit)
- **Trình soạn thảo:** Visual Studio Code (VS Code)
- **Nền tảng phát triển:** .NET SDK (ASP.NET Core MVC)
- **Cơ sở dữ liệu:** Microsoft SQL Server (phát triển cục bộ và SQL Server trên Somee: `Db88232020201_HoThuHang.mssql.somee.com`)
- **Hosting triển khai:** Somee.com (`http://uehptudw88232020201.somee.com`)
- **Quản lý phiên bản:** Git & GitHub

## 3. Thiết kế dữ liệu và cấu trúc MVC
- **Models:** Định nghĩa các thực thể chính như `Category` (Thể loại), `Product` (Sản phẩm), `Order` (Đơn hàng), `OrderDetail` (Chi tiết đơn hàng) và dữ liệu giỏ hàng.
- **Quan hệ dữ liệu:**
  - `Category` – `Product` (1–N): Một thể loại có nhiều sản phẩm, liên kết qua khóa ngoại `CategoryId`.
  - `Order` – `OrderDetail` (1–N): Một đơn hàng gồm nhiều dòng chi tiết sản phẩm qua khóa ngoại `OrderId`.
  - `Product` – `OrderDetail` (1–N): Sản phẩm tham chiếu trong các chi tiết đơn hàng đặt mua.
- **Controllers & Views:** Tách biệt xử lý nghiệp vụ và giao diện Razor (`.cshtml`) với layout dùng chung (`_Layout.cshtml`) cùng các trang danh sách, chi tiết, thêm/sửa, giỏ hàng và thanh toán.

## 4. Các chức năng đã xây dựng
- **Quản lý thể loại:** Xem danh sách, thêm mới, chỉnh sửa và xóa thể loại sản phẩm (tối thiểu 03 thể loại do sinh viên tự nhập).
- **Quản lý sản phẩm (CRUD):** Xem danh sách, xem chi tiết, thêm mới, chỉnh sửa và xóa sản phẩm (tối thiểu 05 sản phẩm tự nhập kèm tên, giá, mô tả, thể loại và hình ảnh phù hợp).
- **Upload và hiển thị hình ảnh:** Tải ảnh sản phẩm từ máy tính (xử lý `IFormFile`), lưu vào `wwwroot/images/` và hiển thị trực tiếp trên giao diện web.
- **Giỏ hàng (Shopping Cart):** Thêm sản phẩm, cập nhật số lượng, xóa sản phẩm, tính thành tiền từng dòng và tự động tính tổng tiền toàn bộ giỏ hàng.
- **Checkout & xác nhận đơn hàng:** Nhập thông tin đặt hàng ở biểu mẫu thanh toán, lưu đơn hàng và chi tiết đơn vào CSDL, sau đó hiển thị trang xác nhận hoàn tất đơn hàng.
- **Giao diện đồng bộ & Responsive:** Bố cục và phong cách thiết kế thống nhất giữa các trang, tương thích hiển thị trên cả máy tính và màn hình điện thoại.

## 5. Hướng dẫn chạy cục bộ và triển khai
### Chạy trên máy cá nhân (Localhost)
1. Kiểm tra file `appsettings.json` và cập nhật chuỗi kết nối cơ sở dữ liệu (`DefaultConnection`) phù hợp với môi trường chạy local.
2. Mở Terminal tại thư mục mã nguồn dự án và chạy:
   ```bash
   dotnet restore
   dotnet run
