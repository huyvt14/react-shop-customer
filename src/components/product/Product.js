import { Component } from "react";
import withRouter from "../../utils/WithRouter";
import "./Product.scss";

class Product extends Component{
    constructor(props){
        super(props);
        this.state= {"data" : this.props.data.dsBienThe, "bienThe" : this.props.data.dsBienThe[0]};
    }

    handleClickSelectProduct =(id) => {
        const url = "/productdetail/" + id.toString();
        this.props.navigate(url);
    }
    
    handleClickSelectColor = (index) => {
        this.setState({bienThe : this.state.data[index]});
    }

    formatMoney(number) {
        const num = number + "";
        return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    render(){
        return(
            <>  
            { this.state.bienThe && 
                <div className={this.props.className}>
                    <div className="product_container">

                    <img onClick= {() => this.handleClickSelectProduct(this.state.bienThe.id)} className="product__image"
                        src={this.state.bienThe.duongDanAnh} alt="sản phẩm"/>

                    {this.state.bienThe.giamGia !== 0 && (
                        <span className="product__sale">
                            -{this.state.bienThe.giamGia*100}%
                        </span>
                    )}

                    {this.state.bienThe.giamGia ? (
                        <>
                            <span className="product__sale">
                                -{this.state.bienThe.giamGia*100}%
                            </span>
                            <div className ="product__discount_price_container">
                                <b className ="product__price product__discount_price">
                                    <span>{this.formatMoney(this.state.bienThe.gia*(1-this.state.bienThe.giamGia))}</span>
                                    <span>đ</span>
                                </b>

                                <b className ="product__original_price">
                                    <span>{this.formatMoney(this.state.bienThe.gia)}</span>
                                    <span>đ</span>
                                </b>
                            </div>

                        </>
                    )
                    :
                    <b className ="product__price">
                        <span>{this.formatMoney(this.state.bienThe.gia)}</span>
                        <span>đ</span>
                    </b>
                    }

                    <p className="product__name">{this.props.data.ten}</p>
                    <div className="product__color_container">
                        {
                        this.state.data.map((item, index)=>(
                            <span className="product__color_row" key={index}>
                                <img className = "product__color--image"
                                    src={item.mauSac.duongDanAnh} alt="ảnh màu"
                                    style={{
                                        border: this.state.bienThe.mauSac.id === item.mauSac.id ? "2px solid yellow" : "1px solid wheat"
                                    }}
                                    onClick={() => (this.handleClickSelectColor(index))}
                                />
                            </span>
                        ))
                        }
                    </div>
                </div>
                </div>
                
            }
            </>
        )
    }
}

export default withRouter(Product);