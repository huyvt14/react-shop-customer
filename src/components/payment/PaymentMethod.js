import { Component } from "react";
import "./PaymentMethod.scss";

class PaymentMethod extends Component {
    constructor(props){
        super(props);
        this.state = {paymentMethod : ""};
    }

    handleOnclickSelectMethod=(paymentMethod)=>{
        this.setState({paymentMethod :paymentMethod});
    }

    handleOnclickUpdateMethod = () => {
        this.props.set_payment_method(this.state.paymentMethod);
        this.props.handleOnclickExit();
    }

    render() {
        return (
            <div id="payment_method_container">
                <div id="payment_method_container__header">
                    <span><b>Chọn phương thức thanh toán</b></span>
                    <span id="payment_method_container__header--exit"
                        onClick={this.props.handleOnclickExit}>x</span>
                </div>

                <div id="payment_method_container__body">
                    < div className = "payment_method" onClick={()=>this.handleOnclickSelectMethod("COD")}
                            style={{border: this.state.paymentMethod === "COD" ? "2px solid wheat" : "none"}}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_cod.jpg" alt="ảnh"/>
                        <p>Thanh toán khi nhận hàng</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>

                    <div className = "payment_method" onClick={()=>this.handleOnclickSelectMethod("MOMO")}
                            style={{border: this.state.paymentMethod === "MOMO" ? "2px solid wheat" : "none"}}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_momo.jpg" alt="ảnh"/>
                        <p>Ví điện tử MOMO</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>

                    <div className = "payment_method" onClick={()=>this.handleOnclickSelectMethod("ZALO")}
                            style={{border: this.state.paymentMethod === "ZALO" ? "2px solid wheat" : "none"}}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_zalopay.jpg" alt="ảnh"/>
                        <p>Ví điện tử ZALO</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>

                    <div className = "payment_method" onClick={()=>this.handleOnclickSelectMethod("VNPAY")}
                            style={{border: this.state.paymentMethod === "VNPAY" ? "2px solid wheat" : "none"}}>
                        <img className = "payment_method--img" src="http://localhost:3000/static/img/method_vnpay.jpg" alt="ảnh"/>
                        <p>Ví điện tử VNPAY</p>
                        <span className = "payment_method--mt">&gt;</span>
                    </div>

                    <div id = "payment_method--order" onClick={this.handleOnclickUpdateMethod}>Xác nhận</div>

                </div>
            </div>
        );
    }
}

export default PaymentMethod;
