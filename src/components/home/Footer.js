import { Component } from "react";
import { AppContext } from "../../utils/AppContext";
import "./FooterS.scss";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { MdEmail } from "react-icons/md";
import { RiMapPin2Fill } from "react-icons/ri";
import { RiMessengerLine } from "react-icons/ri";
import { RiTiktokLine } from "react-icons/ri";
import { RiYoutubeLine } from "react-icons/ri";
import { RiInstagramLine } from "react-icons/ri";
import { SiZalo } from "react-icons/si";

class Footer extends Component {
    static contextType = AppContext;
    constructor(props){
        super(props);
        this.state = {"muaSam" : true, "dichVu" : true, "veYody": true};
        this.inputEmail="";
    }

    handleToggle = (key) => {
        this.setState((preState) => ({
            [key] : !preState[key]
        }));
    };

    handleChange = (e) => {
        this.inputEmail = e.target.value;
    }
    // xử lý input rỗng và gửi email
    handleSubmit = () => {

    };

    render() {
        const { data , isLoadingContext } = this.context;
        if (isLoadingContext) {
            return <div></div>;
        }
        return (
            <div id = "footer_container">
                <div id = "footer_container__lienhe">
                    <div id = "footer_container__lienhe--xinchao" className="footer_container__lienhe--column1">
                        <div>
                            <p id = "footer_container__lienhe--yodyxinchao">YODY XIN CHÀO 💖</p>
                            <p>
                                Chúng tôi luôn quý trọng và tiếp thu mọi ý kiến đóng góp 
                                từ khách hàng, nhằm không ngừng cải thiện và nâng tầm trải 
                                nghiệm dịch vụ cũng như chất lượng sản phẩm.
                            </p>
                        </div>
                        <div id = "footer_container__lienhe--hopthu">
                            <span id = "footer_container__lienhe--icon"><CiMail size={20}/></span>
                            <input id = "footer_container__lienhe--input" onChange={this.handleChange} value = {this.inputEmail} placeholder="Nhập địa chỉ email của bạn"/>
                            <button id = "footer_container__lienhe--button" onClick={this.handleSubmit}>Gửi</button>
                        </div>
                    </div>

                    <div id = "footer_container__lienhe--lienhe" className="footer_container__lienhe--column2">
                        <div className="footer_container__lienhe__cellt">
                            <span className="footer_container__lienhe__cell--icon"><FiPhone size={24}/></span>
                            <p className="footer_container__lienhe__cell--name">Đặt hàng</p>
                            <p className="footer_container__lienhe__cell--content">024 999 86 999</p>
                        </div>
                        <div className="footer_container__lienhe__cellp">
                            <span className="footer_container__lienhe__cell--icon"><MdEmail  size={24}/></span>
                            <p className="footer_container__lienhe__cell--name">Email</p>
                            <p className="footer_container__lienhe__cell--content">chamsockhachhang@yody.vn</p>
                        </div>
                        <div className="footer_container__lienhe__cellt">
                            <span className="footer_container__lienhe__cell--icon"><FiPhone size={24}/></span>
                            <p className="footer_container__lienhe__cell--name">Góp ý khiếu nại</p>
                            <p className="footer_container__lienhe__cell--content">1800 2086</p>
                        </div>
                        <div className="footer_container__lienhe__cellp">
                            <span className="footer_container__lienhe__cell--icon"><RiMapPin2Fill size={26}/></span>
                            <p className="footer_container__lienhe__cell--name">Địa chỉ</p>
                            <p className="footer_container__lienhe__cell--content">Đường An Định - Phường Việt Hoà - TP Hải Dương</p>
                        </div>
                    </div>

                    <div id = "footer_container__lienhe--app" className="footer_container__lienhe--column3">
                        <RiMessengerLine size={40}/>
                        <RiTiktokLine size={40}/>
                        <RiInstagramLine size={40}/>
                        <RiYoutubeLine size={40}/>
                        <SiZalo size={40}/>
                    </div>
                </div>

                <hr/>

                <div id = "footer_container__thongtinchitiet">
                    <div className="footer_container__thongtinchitiet--item">
                        <span className="footer_container__thongtinchitiet--left">HỆ THỐNG CỬA HÀNG</span> 
                        <span className="footer_container__thongtinchitiet--right">▶</span></div>
                    <div className="footer_container__thongtinchitiet--item" onClick={()=>this.handleToggle("muaSam")}>
                        <span className="footer_container__thongtinchitiet--left">MUA SẮM</span> 
                        <span className="footer_container__thongtinchitiet--right">{this.state.muaSam ? "▲" : "▼"}</span>
                        {this.state.muaSam ? 
                            <div hidden></div>
                            :
                            <div className="footer_container__thongtinchitiet--content">
                                {
                                data.map((item, index) => (
                                    <div key={index}>{item.ten}</div>
                                ))}
                            </div>
                        }
                    </div>
                    <div className="footer_container__thongtinchitiet--item" onClick={()=>this.handleToggle("dichVu")}>
                        <span className="footer_container__thongtinchitiet--left">DỊCH VỤ KHÁCH HÀNG</span> 
                        <span className="footer_container__thongtinchitiet--right">{this.state.dichVu ? "▲" : "▼"}</span>
                        {this.state.dichVu ? 
                            <div hidden></div>
                            :
                            < div className="footer_container__thongtinchitiet--content">
                                <div>Chính sách khách hàng thân thiết</div>
                                <div>Chính sách đổi trả</div>
                                <div>Chính sách bảo mật</div>
                                <div>Chính sách thanh toán, giao nhận</div>
                                <div>Chính sách đơn đồng phục</div>
                                <div>Hướng dẫn chọn kích thước</div>
                            </div>
                        }
                    </div>
                    <div className="footer_container__thongtinchitiet--item" onClick={()=>this.handleToggle("veYody")}>
                        <span className="footer_container__thongtinchitiet--left">VỀ YODY</span> 
                        <span className="footer_container__thongtinchitiet--right">{this.state.veYody ? "▲" : "▼"}</span>
                        {this.state.veYody ? 
                            <div hidden></div>
                            :
                            <div className="footer_container__thongtinchitiet--content">
                                <div>Giới thiệu</div>
                                <div>Tuyển dụng</div>
                            </div>
                        }
                    </div>
                </div>

                <hr/>

                <div id = "footer_container__doanhnghiep">
                    <div className="footer_container__doanhnghiep--left">
                        <p>@ CÔNG TY CỔ PHẦN THỜI TRANG YODY</p>
                        <p>
                            Mã số doanh nghiệp: 0801206940. Giấy chứng nhận đăng ký doanh nghiệp do Sở Kế hoạch và Đầu tư 
                            TP Hải Dương cấp lần đầu ngày 04/03/2017
                        </p>
                    </div>
                    <div className="footer_container__doanhnghiep--right">
                        <span className="footer_container__doanhnghiep--right-img"><img src="http://localhost:3000/static/img/dmca.png" alt="DMCA"/></span>
                        <span className="footer_container__doanhnghiep--right-img"><img src="http://localhost:3000/static/img/tb.png" alt="TB"/></span>
                    </div>
                </div>
            </div>
        )
    }
}

export default Footer;