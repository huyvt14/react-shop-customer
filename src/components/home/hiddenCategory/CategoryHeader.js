import React, { Component } from "react";
import { CartContext }from "../../../utils/CartContext";
import withRouter from "../../../utils/WithRouter";

import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";

class CategoryHeader extends Component{
    static contextType = CartContext;
    
    constructor(props){
        super(props);
        this.state = {isShowX : false, keyword : ""};
        this.inputRef = React.createRef();
    }

    componentDidMount() {
        const keyword = this.props.keyword;
        if(keyword) this.setState({keyword : keyword});
        this.inputRef.current.focus();
    }

    handleOnchangeInput=(e)=>{
        const value = e.target.value;
        this.setState({isShowX : true, keyword : value});
        this.props.getProduct(value);
    }

    clearSearchContent = () => {
        document.getElementById("category_header__search").value = "";
        this.setState({isShowX : false, keyword : ""});
        this.props.handleShowSearch(false);
        this.props.handleUpdateData();
    } 

    handleOnclickCart= () =>{
        this.props.navigate("/cart");
        document.body.classList.remove('no-scroll');
    }

    render(){
        return (
            <div id = "category_header">
                <div id = "category_header__logo" onClick={this.props.handleOnclickHiddenCategory}>
                    <img src = "http://localhost:3000/static/img/yody.svg" width= "78px" alt ="yody"/>
                </div>
                <div id="category_header__search_contain">
                    <CiSearch size={20} id="category_header__icon_search"/>
                    <input  ref={this.inputRef} id="category_header__search" autoComplete="off" 
                        type = "text" placeholder = "Tìm kiếm" onChange={this.handleOnchangeInput} value={this.state.keyword}/>
                    {
                        this.state.isShowX && <span id="category_header__clearSearch" onClick={this.clearSearchContent}>X</span>
                    }
                </div>
                <div id = "category_header__cart" onClick ={this.handleOnclickCart}>
                    <HiOutlineShoppingBag size={24} id = "category_header__cart--icon"/>

                    <CartContext.Consumer>
                        {(cartCtx) => cartCtx.cart.length > 0 &&<span 
                            id = "category_header__cart--quantity">{cartCtx.cart.length}</span>}
                    </CartContext.Consumer>
                </div>
            </div>
        )
    }
}

export default withRouter(CategoryHeader);