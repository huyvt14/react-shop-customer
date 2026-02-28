import { Component } from "react";
import withRouter from "../../utils/WithRouter";
import PaymentMethod from "./PaymentMethod";
import axios from "axios";

import "./Payment.scss";

import { CiDeliveryTruck } from "react-icons/ci";
import { PiShoppingBagOpenDuotone } from "react-icons/pi";
import { HiOutlineUser } from "react-icons/hi2";


class Payment extends Component{
    constructor(props){
        super(props);
        this.state = {
            data: this.props.location.state,
            payment_method : "COD" ,
            isShowPaymentMethod: false,
            warningName : false,
            warningTel : false,
            warningAddr : false,
        };
    }

    handleOnclickLogo = () =>{
        this.props.navigate("/");
    }

    handleOnclickBack = () =>{
        this.props.navigate("/cart");
    }

    formatMoney(number) {
        const num = number + "";
        return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".")+"đ";
    }

    getOriginalPrice=()=>{
        return this.state.data.reduce((total, item) => {
            return item.isSelected ? total + item.bienThe.gia * item.quantity : total;
        }, 0);
    }

    getDiscountAmount = () => {
        return this.state.data.reduce((total, item) => {
            return item.bienThe.giamGia !==0 && item.isSelected ? 
                total + item.bienThe.gia * item.bienThe.giamGia * item.quantity 
                : 
                total;
        }, 0);
    }

    render_payment_method = () => {
        switch (this.state.payment_method){
            case "COD":
                return (
                    < div id = "payment_method" onClick={this.handleOnclickPaymentMethod}>
                        <img className = "payment_method--img" 
                            src="http://localhost:3000/static/img/method_cod.jpg" alt="ảnh"/>
                        <p>Thanh toán khi nhận hàng</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>
                )
            case "MOMO":
                return (
                    <div id = "payment_method" onClick={this.handleOnclickPaymentMethod}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_momo.jpg" alt="ảnh"/>
                        <p>Ví điện tử MOMO</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>
                )
            case "ZALO":
                return (
                    <div id = "payment_method" onClick={this.handleOnclickPaymentMethod}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_zalopay.jpg" alt="ảnh"/>
                        <p>Ví điện tử ZALO</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>
                )
            case "VNPAY":
                return (
                    <div id = "payment_method" onClick={this.handleOnclickPaymentMethod}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_vnpay.jpg" alt="ảnh"/>
                        <p>Ví điện tử VNPAY</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>
                )
            default:
                <></>
        }
    }

    set_payment_method = (payment_method) =>{
        this.setState({payment_method:payment_method});
    }

    handleOnclickPaymentMethod=()=> {
        this.setState(prevState => {
            const willShow = !prevState.isShowPaymentMethod;
            return { isShowPaymentMethod: willShow };
        });
    }

    handleOnclickOrder=()=> {
        const name = document.getElementById("name").value;
        const tel = document.getElementById("tel").value;
        const addr = document.getElementById("addr").value;
        const email = document.getElementById("email").value;
        const note = document.getElementById("note").value;

        let checkNameIsNull = false;
        checkNameIsNull = (name ===""|| name === null) ?  true : false;
        let checkTelIsNull = false;
        checkTelIsNull = (tel ===""|| tel === null) ?  true : false;
        let checkAddrIsNull = false;
        checkAddrIsNull = (addr ===""|| addr === null) ?  true : false;
        let checkNull = (checkNameIsNull || checkTelIsNull || checkAddrIsNull);

        if(!checkNull) {
            const order_details = this.state.data.map((item) => ({gia: item.bienThe.gia*(1-item.bienThe.giamGia),
                soLuong : item.quantity, sanPham_id : item.id}));
            
            const order = {ten: name, sdt : tel, diaChi : addr, email : email, ghiChu : note,
                paymentMethod : this.state.payment_method, dsChiTietHoaDon : order_details};
            console.log(order);
            this.postRequest(order);
        }
        else{
            this.setState({warningName:checkNameIsNull, warningTel: checkTelIsNull, warningAddr : checkAddrIsNull});
        }
    }

    postRequest = async (order) => {
        try{
            const response = await axios.post("http://localhost:8080/thanhtoan", order);
            const data = response.data;
            
            if(data === "Đặt hàng thành công"){
               alert("Đặt hàng thành công");
            }

            else if(data === "Số lượng sản phẩm trong kho không đủ"){
                alert("Số lượng sản phẩm trong kho không đủ");
            }

            else{
                window.location.href = data;
            }
            
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    }

    render(){
        const discountAmount = this.getDiscountAmount();
        const originalPrice = this.getOriginalPrice();
        const salePrice = originalPrice - discountAmount;
        return(
            <div id ="payment_container">
                {
                    this.state.isShowPaymentMethod && 
                    <div id ="payment_body__paymentmethod">
                        <PaymentMethod handleOnclickExit = {this.handleOnclickPaymentMethod} 
                            set_payment_method = {this.set_payment_method}/>
                    </div>
                }
                <div id ="payment__header">
                    <img  onClick={this.handleOnclickLogo} id = "payment__header--img" 
                        src = "http://localhost:3000/static/img/yody.svg" alt="ảnh"/>
                </div>
                <div id ="payment__title">
                    <span onClick = {this.handleOnclickBack} id ="payment__title--mt"><b>&larr;</b></span>
                    <p>Xác nhận đặt hàng</p>
                </div>
                
                <div id ="payment_body">
                    <div id ="payment_body_left">
                        <div id ="payment__payer">
                            <p id ="payment__payer--title"><HiOutlineUser size={20}/>&nbsp;Thông tin người nhận</p>
                            {this.state.warningName && <span className="payment__payer--warning">Tên người nhận không được bỏ trống</span>}
                            <input id="name" className = "payment__payer--input" type="text" placeholder="Tên người nhân"/>
                            {this.state.warningTel && <span className="payment__payer--warning">Số điện thoại không được bỏ trống</span>}
                            <input id="tel" className = "payment__payer--input" type="tel" placeholder="Số điện thoại"/>
                            {this.state.warningAddr && <span className="payment__payer--warning">Địa chỉ không được bỏ trống</span>}
                            <input id="addr" className = "payment__payer--input" type="text" placeholder="Địa chỉ"/>
                            <input id="email" className = "payment__payer--input" type="email" placeholder="Email (không bắt buộc)"/>
                            <textarea  id="note" className = "payment__payer--input payment__payer--input_note"  placeholder="Ghi chú (không bắt buộc)"/>
                        </div>

                        <div id ="payment__detail_order">
                            <p id ="payment__detail_order--title"> <PiShoppingBagOpenDuotone  size={20}/>&nbsp; Chi tiết đơn hàng</p>
                            {this.state.data.map((item, index) => (
                                <div  key = {index} className = "payment__left_item">
                                    <img className = "payment__left_item--image" src={item.bienThe.duongDanAnh} alt="ảnh"/>
                                    <div className = "payment_item__left">
                                        <div>
                                            <p className = "payment_item__left--name">{item.bienThe.mauSanPham.ten}</p>
                                            <p className = "payment_item__left--color_size" onClick={()=>this.handleOnclickUpdate(index, item.bienThe.mauSanPham.id)}>
                                                <span >{item.bienThe.mauSac.ten},&nbsp;</span>
                                                <span >{item.kichThuoc.ten}&nbsp;</span>
                                            </p>
                                            
                                        </div>
                                        
                                        <div className = "payment_item__left--quantity">
                                            x{item.quantity}
                                        </div>
                                    </div>
                                    <div className = "payment_item__right">
                                        {
                                            item.bienThe.giamGia !== 0 ? 
                                            (<div>
                                                <p className = "payment_item__right--sale_original payment_item__right--price">{this.formatMoney(item.bienThe.gia)}</p>
                                                <p className = "payment_item__right--sale payment_item__right--price">{this.formatMoney(item.bienThe.gia*(1-item.bienThe.giamGia))}</p>
                                            </div>)
                                            :
                                            (<p className = "payment_item__right--price">{this.formatMoney(item.bienThe.gia)}</p>)
                                        }
                                        
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                    <div id = "payment_content__right">
                        {this.render_payment_method()}
                        <p id = "payment_content__right--title">Chi tiết đơn hàng</p>

                        <p id = "payment_content__right--price">
                            <span>Tổng tiền</span><span className="payment_content__price">{this.formatMoney(originalPrice)}</span>
                        </p>

                        <p id = "payment_content__right--sale">
                            <span>Giảm giá</span><span className="payment_content__price">{this.formatMoney(discountAmount)}</span>
                        </p>
                        <p id = "payment_content__right--price">
                            <span>Thành tiền</span>
                            <span id = "payment_content__right--underline" className="payment_content__price">{this.formatMoney(salePrice)}</span>
                        </p>
                        <span id = "payment_content__right--saving" className="payment_content__price">Tiết kiệm:&nbsp;{this.formatMoney(discountAmount)}</span>
                        {
                            salePrice >= 498000 ? (<p>Đơn được miễn phí vận chuyển nhé!</p>) 
                            :
                            (<p id = "payment_content__right--ship"><CiDeliveryTruck size={20}/>&nbsp;&nbsp;Đơn từ 498k được miễn phí vận chuyển nhé!</p>)
                        }
                        <div id = "payment_content__right--order" onClick={this.handleOnclickOrder}>Đặt hàng</div>
                    </div>
                </div>
            </div>
        )
    }
}

export default withRouter(Payment);