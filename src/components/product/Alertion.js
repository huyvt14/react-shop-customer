import { Component } from "react";
import "./Alertion.scss";
import withRouter from "../../utils/WithRouter";

class Alertion extends Component{
    constructor(props){
        super(props);
        this.state = {
            bienThe : this.props.bienThe,
            sanPham : this.props.sanPham,
            quantity : this.props.quantity,
            name: this.props.name,
        };
    }

    handleClickSelectProduct =() => {
        const url = "/cart";
        this.props.navigate(url);
    }
    render(){
        return (
            <div id = "alertion_container">
                <div id = "alertion_container__header">
                    <span id = "alertion_container--title">Đã thêm vào giỏ hàng</span>
                    <span id = "alertion_container--close_x" onClick={this.props.handleCloseAlertion}>x</span>
                </div>
                <hr/>
                <div id = "alertion_container__body">
                    <img id = "alertion_container__body--img" src= {this.state.bienThe.duongDanAnh} alt="ảnh sản phẩm"/>
                    <div id = "alertion_container__body--infor">
                        <p id = "alertion_container__body_infor--name">{this.state.name}</p>
                        <span id = "alertion_container__body_infor--quantity">x{this.state.quantity}&nbsp;</span>
                        <span id = "alertion_container__body_infor--color">/{this.state.bienThe.mauSac.ten}</span>
                        <span id = "alertion_container__body_infor--size">/{this.state.sanPham.kichThuoc.ten}&nbsp;</span>
                        {
                            this.state.bienThe.giamGia ? 
                            (
                                <div id = "alertion_container__body_infor--price">
                                    <span id = "alertion_container__body_infor--sale_price">
                                        {(1-this.state.bienThe.giamGia)*this.state.bienThe.gia}đ&nbsp;&nbsp;
                                    </span>
                                    <span id = "alertion_container__body_infor--origin_price" 
                                        className="alertion_container__body_infor--origin_price_hidden">
                                        {this.state.bienThe.gia}đ
                                    </span>
                                </div>
                            )
                            :
                            (
                                <p id = "alertion_container__body_infor--price">{this.state.bienThe.gia}đ</p>
                            )
                        }
                        
                    </div>
                </div>
                <div id = "alertion_container__linktocart" onClick={this.handleClickSelectProduct}>Xem giỏ hàng</div>
            </div>
        )
    }
}

export default withRouter(Alertion);