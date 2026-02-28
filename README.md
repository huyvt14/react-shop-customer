# Giao diện trang web thời trang (mẫu Yody).
## 1 Ngôn ngữ & Công nghệ sử dụng
* HTML5, SCSS, JavaScript
* Framework React.js (Class component)
* Gọi API RESTful
## 2 Chức năng giao diện đã thực hiện
* Trang chủ giới thiệu về Yody. <br>
    slide ảnh <br>
![home](./public/static/img_readme/home1.jpg)<br>
![home](./public/static/img_readme/home2.jpg)<br>
    video <br>
![home](./public/static/img_readme/home3.jpg)<br>
![home](./public/static/img_readme/home4.jpg)<br>
    footer <br>
![footer](./public/static/img_readme/footer.jpg)<br>
    * Header có: <br>
    ![header](./public/static/img_readme/header.jpg)<br>
    khi tìm kiếm sản phẩm: hiện ra các sản phẩm <br>
    ![header](./public/static/img_readme/header_search.jpg)<br>
    khi nhấn xem tất cả: -> chuyển sang <br>
    ![header](./public/static/img_readme/result_search_product.jpg)<br>
    Header cũng có thể lựa chọn các chỉ mục trên màn hình: <br>
    ![header](./public/static/img_readme/header2.jpg)<br>
    Chọn nữ -> chuyển trang <br>
    ![header](./public/static/img_readme/product.jpg)<br>

* Tìm kiếm hiển thị các sản phẩm. <br>
    ![search_product](./public/static/img_readme/product.jpg)<br>
    có các lựa chọn trên navigation để chọn vào các mục con có phân trang

* Trang chi tiết sản phẩm.
    ![product_detail](./public/static/img_readme/product_detail.jpg)<br>
    khi nhấn vào hướng dẫn chọn size
    ![product_detail](./public/static/img_readme/product_detail_size.jpg)<br>
    khi thêm vào giỏ hàng -> thông báo
    ![product_detail](./public/static/img_readme/product_detail_addtocart.jpg)<br>
* Giỏ hàng
    ![cart](./public/static/img_readme/cart.jpg)<br>
    khi nhấn xóa 1 sản phẩm -> xác nhận xóa
    ![cart](./public/static/img_readme/cart_remove.jpg)<br>
    khi muốn chọn màu sắc hay kích thước sản phẩm
    ![cart](./public/static/img_readme/cart_update.jpg)<br>
* Thanh toán
    ![payment](./public/static/img_readme/order.jpg)<br>
    có thể chọn phương thức thành toán <br>
    ![payment](./public/static/img_readme/order_payment_method.jpg)<br>
    nhấn đặt hàng chuyển giao diện tích hợp thanh toán bên thứ 3 <br>

## 3 Cấu trúc thư mục
* Tổng quan <br>
![structure](./public/static/img_readme/structure.jpg)<br>
* trong src/components có <br>
    * cart <br>
    ![src/components/cart](./public/static/img_readme/s_cart.jpg)<br>
    * home <br>
    ![src/components/home](./public/static/img_readme/s_home.jpg)<br>
    * payment <br>
    ![src/components/payment](./public/static/img_readme/s_payment.jpg)<br>
    * product <br>
    ![src/components/product](./public/static/img_readme/s_product.jpg)<br>
* trong src/page có <br>
    ![src/page](./public/static/img_readme/s-page.jpg)<br>