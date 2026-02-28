import { Component } from "react";

class ComponentCollection extends Component{

    render(){
        return (
            <div className="component_collection_container">
                <p className="component_category_container__product_type">
                    {this.props.category.ten}
                </p>
                {this.props.category.dsLoaiSanPham.map((item, index) => (
                <div key={index} className="component_category_container__product_type_container">
                    <img src={item.duongDanAnh} alt="ảnh" className="component_category_container__ptc--img"></img>
                    <p>{item.ten}</p>
                </div>
                ))}
            </div>
        )
    } 
}
export default ComponentCollection;