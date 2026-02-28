import { Component } from "react";
import axios from "axios";
import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import ProductDetail from "../components/product/ProductDetail";
import withRouter from "../utils/WithRouter";
import "./ProductDetailPage.scss";

class ProductDetailPage extends Component{
    constructor(props){
        super(props);
        this.state = {data : {}};
    }

    load_data = async (id) => {
        try{
            const url = "http://localhost:8080/home/mausanpham/"+id;
            const response = await axios.get(url);
            this.setState({ data: response.data});
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    }

    componentDidMount(){
        this.load_data(this.props.params.id);
    }

    handleOnclickTrangChu=()=>{
        this.props.navigate("/");
    }


    render(){
        return (
            <div id="product_detail_page">
                
                <Header product_page = {true}/>

                <div id="product_detail_page__navigation">
                    <span className="product_detail_page_navigation__link">
                        <span className="product_detail_page_navigation__link--home"
                            onClick={this.handleOnclickTrangChu}>
                                Trang chủ</span>
                        <span className="product_detail_page_navigation__link--s">&nbsp;/&nbsp;</span>
                        <span className="product_detail_page_navigation__link--name">
                            {this.state.data.ten}
                        </span>
                    </span>
                </div>
                <hr className="product_detail_page--hr"/>
                {this.state.data && this.state.data.dsBienThe ? (
                    <ProductDetail data={this.state.data} />
                ) : (
                    <div>Đang tải dữ liệu...</div>
                )}

                <Footer/>
            </div>
        )
    }
}

export default withRouter(ProductDetailPage);