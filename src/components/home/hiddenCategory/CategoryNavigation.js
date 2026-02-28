import { Component } from "react";
import { BsShop } from "react-icons/bs";
import { IoNewspaperOutline } from "react-icons/io5";
import { FiInbox } from "react-icons/fi";
import { LuTag } from "react-icons/lu";
import { PiShirtFoldedLight } from "react-icons/pi";


class CategoryNavigation extends Component{
    constructor(props){
        super(props)
    }
    
    render(){
        return (
            <div id = "category_navigation">
                <div className="category_navigation__item">
                    <BsShop size={24}/>
                    <span className="category_navigation__item--text">CỬA HÀNG</span>
                </div>
                <div className="category_navigation__item">
                    <IoNewspaperOutline  size={24}/>
                    <span className="category_navigation__item--text">TIN TỨC</span>
                </div>
                <div className="category_navigation__item">
                    <FiInbox size={24}/>
                    <span className="category_navigation__item--text">MỚI VỀ</span>
                </div>
                <div className="category_navigation__item">
                    <LuTag size={24}/>
                    <span className="category_navigation__item--text">ƯU ĐÃI</span>
                </div>
                <div className="category_navigation__item">
                    <PiShirtFoldedLight size={24}/>
                    <span className="category_navigation__item--text">ĐỒNG PHỤC</span>
                </div>
            </div>
        )
    }
}

export default CategoryNavigation;