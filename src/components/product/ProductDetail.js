import { Component } from "react";
import { createRef } from "react";
import SizeGuide from "./SizeGuide";
import Alertion from "./Alertion";
import {CartContext} from "../../utils/CartContext";

import "./ProductDetail.scss";

import { SiZalo } from "react-icons/si";
import { GoShield } from "react-icons/go";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdPublishedWithChanges } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi2";

class ProductDetail extends Component{
    static contextType = CartContext;
    constructor(props) {
        super(props);

        const firstBienThe = props.data?.dsBienThe?.[0] || {};

        this.state = {
            bienThe: firstBienThe,
            sanPham: firstBienThe.dsSanPham[0],
            anh: firstBienThe.dsAnhSanPham[0],
            isShowGuide: false,
            isShowAlertion: false,
            leftImage :firstBienThe.dsAnhSanPham[firstBienThe.dsAnhSanPham.length-1],
            rightImage : firstBienThe.dsAnhSanPham.length > 1 ? firstBienThe.dsAnhSanPham[1]: {},

            isDown: false,
            startX: 0
        };
        this.walk = 0;
        this.quantity = 1;
        this.sliderRef = createRef();
        this.initialTransform = -520;
    }

    handleMouseDown = (e) => {
        const startX = e.pageX - this.sliderRef.current.offsetLeft;
        this.setState({
            isDown: true,
            startX: startX
        });
        this.sliderRef.current.style.transition = 'none';
    };

    handleMouseMove = (e) => {
        if (!this.state.isDown) return;
        e.preventDefault();
        const x = e.pageX - this.sliderRef.current.offsetLeft;
        this.walk = x - this.state.startX;

        this.sliderRef.current.style.transform = `translateX(${this.initialTransform + this.walk}px)`;

        if (this.walk > 230) {
            this.handleChangeImage("<");
            this.handleMouseUp();
        } else if (this.walk < -230) {
            this.handleChangeImage(">");
            this.handleMouseUp();
        }
    };

    handleMouseUp = () => {
        this.setState({ isDown: false });
        if (this.walk <= 230 && this.walk >= -230) {
            this.sliderRef.current.style.transition = 'transform 0.3s ease-out';
            this.sliderRef.current.style.transform = `translateX(${this.initialTransform}px)`;
        }
        this.walk = 0;
    };

    componentDidMount() {
        window.addEventListener("mouseup", this.handleMouseUp);
    }

    componentWillUnmount() {
        window.removeEventListener("mouseup", this.handleMouseUp);
    }

    handleChangeImage = (btn, callback) => {
        let slide = document.getElementById("productDetail__images--slide");

        slide.style.transition = "transform 0.4s ease-out";
        slide.style.transform = btn === ">" ? "translateX(-1040px)" : "translateX(0px)";
        
        const onTransitionEnd = () => {
            const update_slide = () => {
                let index = this.state.bienThe.dsAnhSanPham.indexOf(this.state.anh);
                let mainImage = {};
                let leftImage = {};
                let rightImage = {};
                if(btn === '>'){
                    leftImage = this.state.anh;
                    mainImage = this.state.rightImage;
                    rightImage = this.state.bienThe.dsAnhSanPham[(index + 2) % this.state.bienThe.dsAnhSanPham.length];
                }
                if(btn === '<'){
                    rightImage = this.state.anh;
                    mainImage = this.state.leftImage;
                    leftImage = this.state.bienThe.dsAnhSanPham[(index - 2 + this.state.bienThe.dsAnhSanPham.length) % this.state.bienThe.dsAnhSanPham.length];
                }
                return {anh : mainImage, leftImage : leftImage, rightImage : rightImage};
            };
            this.setState(update_slide(), () =>{
                slide.style.transition = "none";
                slide.style.transform = "translateX(-520px)";
                if(callback) callback();
            });
            slide.removeEventListener("transitionend", onTransitionEnd);
        };
        slide.addEventListener("transitionend", onTransitionEnd);
    };

    handleOnclickSizeGuide=()=>{
        this.setState(prevState => {
            const willShow = !prevState.isShowGuide;
            console.log("hiện thị hướng dẫn");
            if (willShow) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "auto";
            }

            return { isShowGuide: willShow };
        });
    };

    handleClickSelectColor = (index) => {
        const bienThe = this.props.data.dsBienThe[index];
        const sanPham = bienThe.dsSanPham.find(sp => sp.soLuong > 0);
        this.setState({
            bienThe : bienThe,
            sanPham : sanPham,
            anh: bienThe.dsAnhSanPham[0],
            leftImage : bienThe.dsAnhSanPham[bienThe.dsAnhSanPham.length-1],
            rightImage : bienThe.dsAnhSanPham.length > 1 ?bienThe.dsAnhSanPham[1]: {},
        });
    };

    handleClickSelectSize = (index) => {
        this.setState({sanPham : this.state.bienThe.dsSanPham[index]});
    };

    formatMoney(number) {
        const num = number + "";
        return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
    };

    setQuantity = (quantity) => {
        this.quantity = quantity;
    };

    handleOnclickAddToCart=()=>{
        const item = {
            product_id : this.state.sanPham.id, 
            isSelected : true, 
            quantity: this.quantity
        };
        const { addToCart } = this.context;
        addToCart(item);
        this.handleOpenAlertion();
    };

    handleOpenAlertion = () =>{
        this.setState({isShowAlertion: true }, 
            () => {setTimeout(() => {
                this.setState({isShowAlertion:false});
            }, 4000 )});
    };

    handleCloseAlertion = () => {
        this.setState({isShowAlertion:false});
    }

    checkQuantityOfBienThe=(bienThe)=>{
        const sanPham = bienThe.dsSanPham.find(sp => sp.soLuong !==0);
        return (sanPham);
    }

    handleOclickImg = (id_img) => {
        const { bienThe, anh } = this.state;
        const newImgIndex = bienThe.dsAnhSanPham.findIndex(a => a.id === id_img);
        const presentImgIndex = bienThe.dsAnhSanPham.findIndex(a => a.id === anh.id);

        let number = 0;
        let btn = "";

        if (newImgIndex < presentImgIndex) {
            number = presentImgIndex - newImgIndex;
            btn = "<";
        } else {
            number = newImgIndex - presentImgIndex;
            btn = ">";
        }

        const changeStep = () => {
            if (number > 0) {
                number--;
                this.handleChangeImage(btn, () => {
                    setTimeout(changeStep, 10);
                });
            }
        };

        changeStep();
    }

    render(){
        return(
            <div id="productDetail__container">

                <div id="productDetail__sizeguide">
                    {
                        this.state.isShowGuide && <SizeGuide handleOnclickExitSizeGuide = {this.handleOnclickSizeGuide}/>
                    }
                </div>

                <div id="productDetail__alertion">
                    {
                        this.state.isShowAlertion && 
                        <Alertion bienThe = {this.state.bienThe} sanPham = {this.state.sanPham} name = {this.props.data.ten}
                        quantity = {this.quantity} handleCloseAlertion = {this.handleCloseAlertion}/>
                    }
                </div>

                <div id="productDetail__containerLeft">
                    
                    <div id="productDetail__images">
                        <div id="productDetail__images--frame"
                            onMouseDown={this.handleMouseDown}
                            onMouseUp={this.handleMouseUp}
                            onMouseMove={this.handleMouseMove}>

                            <div id="productDetail__images--slide" ref={this.sliderRef}>
                                <img id="productDetail__leftImage" src=	{this.state.leftImage.duongDanAnh} alt="a1"/>
                                <img id="productDetail__mainImage" src={this.state.anh.duongDanAnh} alt="a"/>
                                <img id="productDetail__rightImage" src={this.state.rightImage.duongDanAnh} alt="a2"/>
                            </div>
                        </div>
                        <span className="btn_changeImge btn_left"
                                onClick={() => (this.handleChangeImage('<'))}>&#10094;</span>
                        <span className="btn_changeImge btn_right"
                            onClick={() => (this.handleChangeImage('>'))}>&#10095;</span>

                        <div id="productDetail__images--extraContainer">
                            <ul id="productDetail__images--ul">
                                {this.state.bienThe.dsAnhSanPham.map((item, index) => (
                                    <li key={index}>
                                        <img src={item.duongDanAnh} alt="" className = "productDetail__images--extra"
                                        onClick={() => this.handleOclickImg(item.id)}
                                            style={{border : this.state.anh.duongDanAnh === item.duongDanAnh 
                                                ? "1px solid yellow" : "1px solid gray"}}
                                        />
                                    </li>
                                ))
                                }
                            </ul>
                        </div>
                    </div>

                    <Question/>
                    
                </div>

                <div id="productDetail__containerRight">
                    {this.state.bienThe.giamGia ? (
                        <>
                            <div className ="productDetail__discount_price_container">
                                <b className ="productDetail__price product__discount_price">
                                    <span>{this.formatMoney(this.state.bienThe.gia*(1-this.state.bienThe.giamGia))}</span>
                                </b>

                                <b className ="productDetail__original_price">
                                    <span>{this.formatMoney(this.state.bienThe.gia)}</span>
                                </b>
                                <span className="productDetail__sale">
                                    -{this.state.bienThe.giamGia*100}%
                                </span>
                            </div>

                        </>
                    )
                    :
                    <b className ="productDetail__price">
                        <span>{this.formatMoney(this.state.bienThe.gia)}</span>
                    </b>
                    }

                    <p id="productDetail__name">{this.props.data.ten}</p>
                    <br/>
                    <div id="productDetail__color">
                        <span>Màu sắc: {this.state.bienThe.mauSac.ten}</span>
                        <div id="productDetail__color--row">
                            {
                            this.props.data.dsBienThe.map((item, index)=>(
                                !this.checkQuantityOfBienThe(item) ? 
                                (
                                    <div className="productDetail__color--cell" key={index}>
                                        <span className="productDetail__color--line">/</span>
                                        <img className="productDetail__color--item productDetail__color--item--ofs"  alt="" key={index}
                                            style={{border: this.state.bienThe.mauSac.id === item.mauSac.id ? "2px solid yellow" : "1px solid wheat"}}
                                            src={item.mauSac.duongDanAnh}/>
                                    </div>
                                )
                                :
                                (
                                <img className="productDetail__color--item"  alt="" key={index}
                                    style={{border: this.state.bienThe.mauSac.id === item.mauSac.id ? "2px solid yellow" : "1px solid wheat"}}
                                    onClick={()=>(this.handleClickSelectColor(index))} src={item.mauSac.duongDanAnh}/>
                                )
                            ))
                            }
                        </div>
                    </div>
                    <br/>
                    <div id="productDetail__size">
                        <span id="productDetail__size--title">Kích thước: {this.state.sanPham.kichThuoc.ten}</span>
                        <span id="productDetail__size--guide" onClick={this.handleOnclickSizeGuide}>Hướng dẫn chọn size</span>
                        <div id="productDetail__size--row">
                            {
                            this.state.bienThe.dsSanPham.map((item, index)=>(
                                item.soLuong === 0 ? (
                                    <div className="product__size--cell" key={index}>
                                        <span className="product__size--line">/</span>
                                        <span
                                            className="product__size--item product__size--item--ofs"
                                            key={index}
                                            style={{
                                                border:
                                                    this.state.sanPham?.kichThuoc?.id === item.kichThuoc?.id
                                                        ? "2px solid yellow"
                                                        : "1px solid wheat"
                                            }}
                                        >
                                            {item.kichThuoc?.ten}
                                        </span>
                                    </div>
                                    
                                )
                                :
                                (
                                <span className="product__size--item" key={index} 
                                    style={{border: this.state.sanPham.kichThuoc.id === item.kichThuoc.id ?
                                        "2px solid yellow" : "1px solid wheat"}}
                                    onClick={()=>(this.handleClickSelectSize(index))}>
                                    {item.kichThuoc.ten}
                                </span>
                                )
                            ))
                            }
                        </div>
                    </div>

                    <br/>

                    <div id="productDetail__addtocart">
                        <Quantity setQuantity={this.setQuantity}/>
                        <button onClick = {this.handleOnclickAddToCart} id="productDetail__addtocart--btn">
                            Thêm vào giỏ hàng &nbsp;&nbsp;<HiOutlineShoppingBag size={20}/>
                        </button>
                    </div>

                    <br/>

                    <div id="product__containerCommitment">
                        <div id="product__containerCommitment--title">YODY cam kết ✅ </div>
                        
                        <div id="product__containerCommitment--content">
                            <div className="product__containerCommitment--item">
                                <CiDeliveryTruck size={30} className="product__containerCommitment--icon"/>
                                <span>Giao trong 3-5 ngày và freeship đơn từ 498k</span>
                            </div>

                            <div className="product__containerCommitment--item">
                                <MdPublishedWithChanges size={30} className="product__containerCommitment--icon"/>
                                <span>Mặc không hợp đổi trả miễn phí</span>
                            </div>

                            <div className="product__containerCommitment--item">
                                <GoShield size={30} className="product__containerCommitment--icon"/>
                                <span>Cam kết bảo mật thông tin khách hàng</span>
                            </div>

                            <div className="product__containerCommitment--item">
                                <SiZalo size={30} className="product__containerCommitment--icon"/>
                                <span>Cần tư vấn thêm? Chat ngay!</span>
                            </div>
                        </div>
                        
                    </div>

                </div>
            </div>
        )
    }
}

export default ProductDetail;


export class Question extends Component{
    constructor(props){
        super(props);

        this.state = {
            detail : false,
            question : {
                isOpen: false,
                order : false,
                ship : false,
                return: false,
                offer:false,
                guarantee: false
            }
        }
    }

    handleOnclickInformation= (name) =>{
        switch(name){
            case("detail"):
                this.setState((preState)=>({detail : !preState.detail}));
                break;
            case("question"):
                this.setState((preState)=>({question :{...preState.question, isOpen : !preState.question.isOpen} }));
                break;
            case("order"):
                this.setState((preState)=>({question : {...preState.question,order: !preState.question.order}}));
                break;
            case("ship"):
                this.setState((preState)=>({question : {...preState.question,ship: !preState.question.ship}}));
                break;
            case("return"):
                this.setState((preState)=>({question : {...preState.question,return: !preState.question.return}}));
                break;
            case("offer"):
                this.setState((preState)=>({question : {...preState.question,offer:!preState.question.offer}}));
                break;
            case("guarantee"):
                this.setState((preState)=>({question : {...preState.question,guarantee:!preState.question.guarantee}}));
                break;
            default:
                break;
        }
    }

    render(){
        return(
            <>
                <div className ="productDetail__text">
                    <span className ="productDetail__text--title1" onClick={()=> this.handleOnclickInformation("detail")}>
                        Chi tiết sản phẩm
                        <span className ="productDetail__toggleDropdown--parent">
                            {this.state.detail ? <span>─</span> : <span>+</span>}
                        </span>
                    </span>
                    
                    {this.state.detail && 
                        (<div className ="productDetail__text--content">
                            Áo Sơ Mi Nam Cộc Tay Business Không Đường May
                            Chất liệu: Waffle dứa
                            Thành phần: Vải Chính : 77% Polyamide, 23% Elastane
                            
                            <p className ="productDetail__text--title2">Ưu điểm chất liệu:</p>

                            Kiểu dệt waffle hiệu ứng mắt dứa: Tăng cường độ thông thoáng, hạn chế bí nóng khi tiếp xúc trực tiếp với da.
                            Siêu co giãn và đàn hồi: Nhờ kết cấu dệt waffle kết hợp với sợi chun, áo cho cảm giác linh hoạt và thoải mái trong mọi chuyển động.
                            Mềm mại, thấm hút mồ hôi tốt: Đem lại cảm giác dễ chịu, khô thoáng suốt cả ngày, đặc biệt trong điều kiện thời tiết nóng ẩm.
                            
                            <p className ="productDetail__text--title2">Đặc điểm thiết kế:</p>

                            Áo sơ mi nam tay ngắn ứng dụng công nghệ ép keo không đường may: Tạo bề mặt phẳng mịn, hiện đại và chỉn chu.
                            Phom dáng suông dễ mặc: Tôn dáng nhẹ nhàng, phù hợp nhiều vóc dáng, linh hoạt khi phối đồ.
                            Chi tiết cắt vai thân sau trẻ trung, tinh tế: Tăng thêm điểm nhấn thời trang, mang lại diện mạo hiện đại cho người mặc.
                            
                            <p className ="productDetail__text--title2">Gợi ý phối đồ:</p>

                            Kết hợp cùng quần short khaki hoặc jeans slim cho phong cách năng động, trẻ trung.
                            Phối với quần âu đứng phom và giày loafers để tạo outfit thanh lịch, dễ ứng dụng trong các buổi gặp mặt, đi làm không gò bó.
                            Có thể layer thêm áo thun trắng bên trong và mở cúc ngoài để tạo phong cách casual layering tinh tế.
                        </div>) 
                    }
                </div>

                <div className ="productDetail__text">
                    <span className ="productDetail__text--title1" onClick={()=> this.handleOnclickInformation("question")}>
                        Câu hỏi thường gặp
                        <span className ="productDetail__toggleDropdown--parent">
                            {this.state.question.isOpen ? <span>─</span> : <span>+</span>}
                        </span>
                    </span>

                    {this.state.question.isOpen && 
                        (<div className ="productDetail__text--content">
                            <p className ="productDetail__text--title2" onClick={()=> this.handleOnclickInformation("order")}>
                                Đặt hàng Online thành công trong bao lâu tôi sẽ nhận được hàng?
                                <span className ="productDetail__toggleDropdown--child">
                                    {this.state.question.order ? <span>─</span> : <span>+</span>}
                                </span>
                            </p>
                            {this.state.question.order && (
                                <span>
                                    Khách hàng khi đã được xác nhận đơn hàng đặt mua trên Website, Facebook, Zalo... 
                                    và các kênh thông tin chính thức khác của YODY sẽ nhận được sản phẩm 
                                    trong vòng từ 3-5 ngày làm việc (tuỳ thuộc khu vực nhận hàng).
                                </span>
                            )}

                            <p className ="productDetail__text--title2" onClick={()=> this.handleOnclickInformation("ship")}>
                                Đặt hàng Online tôi có được miễn phí vận chuyển không?
                                <span className ="productDetail__toggleDropdown--child">
                                    {this.state.question.ship ? <span>─</span> : <span>+</span>}
                                </span>
                            </p>
                            {this.state.question.ship && (
                                <span>
                                    Miễn phí vận chuyển cho đơn hàng từ 498.000đ trở lên.
                                </span>
                            )}

                            <p className ="productDetail__text--title2" onClick={()=> this.handleOnclickInformation("return")}>
                                Sản phẩm không vừa có thể đổi trả không?
                                <span className ="productDetail__toggleDropdown--child">
                                    {this.state.question.return ? <span>─</span> : <span>+</span>}
                                </span>
                            </p>
                            {this.state.question.return &&(
                                <span>
                                    YODY hỗ trợ trả, đổi size sản phẩm trong 15 ngày với sản phẩm có chiết khấu thấp hơn 50%. 
                                    Trong trường hợp, Khách hàng muốn đổi sang màu khác hoặc đổi sang sản phẩm khác sẽ được 
                                    áp dụng theo giá niêm yết hoặc chương trình khuyến mãi hiện tại (nếu có).
                                </span>
                            )}

                            <p className ="productDetail__text--title2" onClick={()=> this.handleOnclickInformation("offer")}>
                                Sản phẩm có được bảo hành trong quá trình sử dụng không?
                                <span className ="productDetail__toggleDropdown--child">
                                    {this.state.question.offer ? <span>─</span> : <span>+</span>}
                                </span>
                            </p>
                            {this.state.question.offer && (
                                <span>
                                    Sản phẩm chiết khấu thấp hơn 50% được bảo hành trong 6 tháng tính từ thời gian nhận hàng thành công đầu tiên.
                                    <ul>
                                        <li>Bảo hành đổi mới sản phẩm nếu lỗi liên quan đến chất liệu.</li>
                                        <li>Bảo hành sửa chữa, thay mới cúc, chỉ, khóa...</li>
                                        <li>Hỗ trợ sửa, cắt gấu, bóp, nới...miễn phí</li>
                                    </ul>
                                </span>
                            )}

                            <div className ="productDetail__text--title2" onClick={()=> this.handleOnclickInformation("guarantee")}>
                                <span className ="productDetail__text--title21">Với mỗi đơn hàng thành công Khách hàng sẽ nhận được ưu đãi gì từ YODY?</span>
                                <span className ="productDetail__toggleDropdown--child">
                                    {this.state.question.guarantee ? <span>─</span> : <span>+</span>}
                                </span>
                            </div>
                            {this.state.question.guarantee && (
                                <span>
                                    Cứ mỗi 100.000đ trên hóa đơn thanh toán, khách hàng sẽ được tích 01 điểm tích luỹ.
                                    Với 1 điểm tích luỹ tương ứng được giảm 1.000đ trên đơn hàng.
                                </span>
                            )}
                        </div>)
                    }
                </div>
            </>
        )
    }
}


export class Quantity extends Component{
    constructor(props){
        super(props);

        this.state = {
            quantity : 1,
        }
    }

    handleOnclikDecreaseQuantity=()=>{
        this.state.quantity === 1 ? this.setState({quantity:1}) : this.setState(
           (prevState) => ({quantity: prevState.quantity - 1})
            ,() => this.props.setQuantity(this.state.quantity));
    }

    handleOnclikIncreaseQuantity=()=>{
        this.setState((prevState) => ({quantity: prevState.quantity + 1})
            ,() => this.props.setQuantity(this.state.quantity));
    }

    handleOnchageQuantity=(e)=>{
        const input = e.target.value;
        if (/^\d*$/.test(input)) {
            this.setState({quantity : Number(input)}, 
                () => this.props.setQuantity(this.state.quantity));
        }
        else{
            this.setState({quantity:1});
        }
    }

    render(){
        return(
            <div id="productDetail__addtocart--quantity">
                <span id="productDetail__addtocart--decrease" onClick={this.handleOnclikDecreaseQuantity}>─</span>
                <input type="text" id="productDetail__addtocart--input" onChange={this.handleOnchageQuantity} 
                    value={this.state.quantity} autoComplete="off"/>
                <span id="productDetail__addtocart--increase" onClick={this.handleOnclikIncreaseQuantity}>+</span>
            </div>
        )
    }
}
