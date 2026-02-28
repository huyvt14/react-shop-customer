import { Component } from "react";
import axios from "axios";
import CategoryHeader from "./CategoryHeader";
import CategoryNavigation from "./CategoryNavigation";
import ComponentCategory from "./ComponentCategory";
import ComponentCollection from "./ComponentCollection";
import Product from "../../product/Product";
import withRouter from "../../../utils/WithRouter";
import "./Category.scss";

class HiddedCategory extends Component{
    constructor(props){
        super(props);
        this.state={data: [], isShowSearch: false, keyword : null};
    }

    handleShowSearch = (enable) => {
        this.setState({isShowSearch: enable});
    }

    handleUpdateData =() => {
        this.setState({data: []});
    }

    handlesSelectProduct= () => {
        document.body.classList.remove('no-scroll');
    }

    hanleOnclickAllProduct = () => {
        const url = "/searchproduct/" + this.state.keyword;
        this.props.navigate(url);
        document.body.classList.remove('no-scroll');
    }

    searchProducts = async (keyword) => {
        try{
            if(keyword===""){
                this.setState({data : [],  isShowSearch : true, keyword : null});
            }
            else{
                const url = `http://localhost:8080/home/mausanpham/timkiem?keyword=${keyword}`;
                const reponse = await axios.get(url);
                if(reponse.data){
                    this.setState({data : reponse.data, isShowSearch : true, keyword : keyword});
                }
            }
        }
        catch(e){
            console.log(e);
        }
    }

    componentDidMount() {
        this.setState({keyword:this.props.keyword});
        if(this.props.keyword) this.searchProducts(this.props.keyword);
    }

    render(){
        return (
            <div id = "hidden_category_container">
                <CategoryHeader getProduct={this.searchProducts} 
                                handleOnclickHiddenCategory = {this.props.handleOnclickHiddenCategory}
                                handleShowSearch = {this.handleShowSearch}
                                handleUpdateData = {this.handleUpdateData}
                                keyword = {this.state.keyword}/>

                <hr id="hidden_category__hr"/>
                {Object.keys(this.state.data).length === 0 && !this.state.isShowSearch ? 
                <>
                    <CategoryNavigation/>
                    <div id="hidden_category__category_main">
                        <ComponentCategory category = {this.props.dsDanhMuc[0]} />
                        <ComponentCategory category = {this.props.dsDanhMuc[1]} />
                        <ComponentCategory category = {this.props.dsDanhMuc[2]} />
                        <ComponentCollection category = {this.props.dsDanhMuc[3]} />
                    </div>
                </>
                :
                <>
                    <div id="hidden_category__category_main--product">
                        <p>Kết quả tìm kiếm</p>
                        <p id="hidden_category__category_main--more" onClick={this.hanleOnclickAllProduct}>
                            Xem tất cả
                        </p>
                    </div>
                    {
                        this.state.isShowSearch && <div id="hidden_category__category_main--container">
                        { Array.isArray(this.state.data) && this.state.data.map((product, index) => (
                            <span key={index} className="hidden_category__category_main--item" 
                                onClick={this.handlesSelectProduct}>
                                <Product data={product} className="small" scroll ={true}/>
                            </span>
                        ))}
                    </div>
                    }
                </>
                }
                <span id="category__button--close" onClick={this.props.handleOnclickHiddenCategory}>
                    <span id="category__button--closeX">X&nbsp;&nbsp;&nbsp;&nbsp;Đóng</span>
                </span>
            </div>
        )
    }
}
export default withRouter(HiddedCategory);