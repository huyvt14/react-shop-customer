import { Component } from "react";
import HiddedCategory from "./hiddenCategory/HiddenCategory";
import "./HeaderS.scss";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import withRouter from "../../utils/WithRouter";
import { AppContext } from "../../utils/AppContext";
import { CartContext } from "../../utils/CartContext";

class Header extends Component{
    static contextType = AppContext;

    constructor(props) {
        super(props);

        let scrolled = false;
        if(this.props.product_page === true) {
            scrolled = true ;
        }

        this.state = {
            scrolled: scrolled,
            isHiddenCategory : true,
            keyword : "",
        };

    }

    handleOnclickHiddenCategory = () => {
    this.setState(
        (prevState) => ({
            isHiddenCategory: !prevState.isHiddenCategory,
            }),
            () => {
            if (this.state.isHiddenCategory) {
                document.body.classList.remove('no-scroll');
            } else {
                document.body.classList.add('no-scroll');
            }
        });
    };

    componentDidMount() {
        const keyword = this.props.keyword;
        if(keyword) this.setState({keyword : keyword});
        if(this.props.product_page!==true){
            window.addEventListener("scroll", this.handleScroll);
        }
    }

    componentWillUnmount() {
        if(this.props.product_page!==true){
            window.removeEventListener("scroll", this.handleScroll);
        }
    }

    handleScroll = () => {
        this.setState({ scrolled: window.scrollY > 250 });
    };

    handleOnclickLogo= () =>{
        this.props.navigate("/");
    }

    handleOnclickCart= () =>{
        this.props.navigate("/cart");
    }

    render(){
        const { scrolled } = this.state;
        const { data , isLoadingContext } = this.context;
        if (isLoadingContext) {
            return <div></div>;
        }
        return (
            this.state.isHiddenCategory ?
                (
                <div id = "header_container" className={scrolled ? "scrolled" : ""}>
                    <div id="header__category--left" onClick={this.handleOnclickHiddenCategory}> 
                        <span>&#9776;&nbsp;Danh mục</span> 
                    </div>
                    <div id = "header__logo--center">
                        <img onClick ={this.handleOnclickLogo} src = "http://localhost:3000/static/img/yody.svg" width= "70px" alt ="anh yody"
                            id = "header__logo--logo"/>
                    </div>
                    <div id = "header__right">
                        <div id = "header__search">
                            <CiSearch size={20} id="header__search--icon"/>
                            <input id="header__search--input" type = "text" placeholder = "Tìm kiếm"
                                autoComplete="off" spellCheck="false" onChange={() => {}}
                                onClick={this.handleOnclickHiddenCategory} value={this.state.keyword}/>
                        </div>
                        <div id = "header__cart" onClick ={this.handleOnclickCart}>
                            <HiOutlineShoppingBag size={24} id = "header__cart--icon"/>

                            <CartContext.Consumer>
                                {(cartCtx) => cartCtx.cart.length > 0 &&<span id = "header__cart--quantity">{cartCtx.cart.length}</span>}
                            </CartContext.Consumer>

                        </div>
                    </div>
                </div>)
                :
                (<HiddedCategory handleOnclickHiddenCategory = {this.handleOnclickHiddenCategory}
                    dsDanhMuc = {data} keyword = {this.state.keyword}/>)
        )
    }
}

export default withRouter(Header);