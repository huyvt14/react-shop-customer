import { Component } from "react";
import withRouter from "../../../utils/WithRouter";

class ComponentCategory extends Component{
    constructor(props){
        super(props);
        
        const dropdownState = {};
        this.props.category.dsLoaiSanPham.forEach(item => {
            dropdownState[item.ten] = false;
        });
        this.state = {dropdownState : dropdownState, productType : {name : "", id : 0}};
    }

    toggleDropdown = (ten, id) => {
        const stateTen = this.state.dropdownState[ten];
        const newState = {};
        Object.keys(this.state.dropdownState).forEach(key => {
            newState[key] = false;
        });
        newState[ten] = !stateTen;
        this.setState({ dropdownState: newState, productType : {name: ten, id : id}});
    };
    
    handleOnclickProductSample = (id_product_line) => {
        const url = "/productsample/3/" + id_product_line.toString();
        if (this.props.location.pathname === url) {
            window.location.reload();
        } else {
            this.props.navigate(url);
        }
        document.body.classList.remove('no-scroll');
    }

    handleOnclickProductSamples = (id_product_type) => {
        const url = "/productsample/2/" + id_product_type.toString();
        if (this.props.location.pathname === url) {
            window.location.reload();
        } else {
            this.props.navigate(url);
        }
        document.body.classList.remove('no-scroll');
    }

    handleOnClickCategory = () => {
        const url = "/productsample/1/" + this.props.category.id;
        if (this.props.location.pathname === url) {
            window.location.reload();
        } else {
            this.props.navigate(url);
        }
        document.body.classList.remove('no-scroll');
    }

    render(){
        return (
            <div className="component_category_container">
                <p className="component_category_container__product_type" 
                    onClick={this.handleOnClickCategory}>
                    {this.props.category.ten}
                </p>

                {this.props.category.dsLoaiSanPham.map((item, index) => (
                    <div key={index} className="component_category_container__product_type_container">
                        <div onClick={() => this.toggleDropdown(item.ten, item.id)}
                            className="component_category_container__product_type--container">
                            <img className="component_category_container__product_type--image" src={item.duongDanAnh} alt="ảnh"></img>
                            <span className="component_category_container__product_type--name">{item.ten}</span>
                            <span className="component_category_container__product_type--toggle">{this.state.dropdownState[item.ten]  ? "▲" : "▼"}</span>
                        </div>

                        <div>{this.state.dropdownState[item.ten] && (
                                <ul className="component_category_container__product_type--content">
                                    <li onClick={() => this.handleOnclickProductSamples(item.id)}
                                        className="component_category_container__product_type--content_item">
                                        Tất cả
                                    </li>
                                    {Array.isArray(item.dsDongSanPham) && item.dsDongSanPham.map((it, idx) => (
                                        <li key={idx} onClick={() => this.handleOnclickProductSample(it.id)}
                                        className="component_category_container__product_type--content_item">{it.ten}</li>
                                    ))}
                                </ul>
                        )}</div>
                    </div>
                ))}
            </div>
        )
    } 
}
export default withRouter(ComponentCategory);