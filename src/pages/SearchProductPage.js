import { Component } from "react";
import axios from "axios";

import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import Product from "../components/product/Product";
import withRouter from "../utils/WithRouter";
import "./SearchProductPage.scss";

class SearchProductPage extends Component{

    constructor(props){
        super(props);

        this.state = { dataProductSample : [],
            page: 0,
            size: 4,
            totalPages: 0,
            loading: false,
            hasMore: true,
            totalElements : 0,
        };
    }

    load_product_data = async (keyword) => {
        try {
            const { page, size } = this.state;
            this.setState({ loading: true });
            let currentPage = page;
            let currentData = this.state.dataProductSample;

            const url = `http://localhost:8080/home/mausanpham/timkiem/${currentPage}/${size}?keyword=${keyword}`;
            const response = await axios.get(url);

            const newProducts = Array.isArray(response.data.dsMauSanPham)
                ? response.data.dsMauSanPham
                : [];

            this.setState({
                dataProductSample: [...currentData, ...newProducts],
                page: currentPage + 1,
                totalPages: response.data.totalPages,
                loading: false,
                hasMore: currentPage + 1 < response.data.totalPages,
                totalElements : response.data.totalElements,
            });

        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            this.setState({ loading: false });
        }
    };
    
    componentDidMount(){
        this.load_product_data(this.props.params.keyword);
        window.addEventListener("scroll", this.handleScroll);
    }

    componentWillUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
    }


    handleScroll = () => {
        const {hasMore, loading} = this.state;
        if (!hasMore || loading) return;
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        if (scrollTop + clientHeight >= scrollHeight -250) {
            this.load_product_data(this.props.params.keyword);
        }
    };

    render(){
        return (
            <div>
                <Header product_page = {true} keyword = {this.props.params.keyword}/>
                <div id = "search_product_page_main">
                    <div id="search_product_page__navigation">
                        <div id="search_product_page__navigation--infor">
                            <span id="search_product_page__navigation--text" >
                                Kết quả tìm kiếm &nbsp;
                            </span>
                            <span id="search_product_page__navigation--keyword" >
                                {this.props.params.keyword} &nbsp;
                            </span>
                            <span id="search_product_page__navigation--product">
                                {this.state.totalElements} &nbsp; sản phẩm
                            </span>
                        </div>
                    </div>

                    <hr className="search_product_page--hr"/>

                    <div id = "search_product_page__content">
                        {
                            Array.isArray(this.state.dataProductSample) && this.state.dataProductSample.map((item, index) => (
                                <div key={index} className = "search_product_page__content--item">
                                    {<Product data={item}/> }
                                </div>
                            ))
                        }
                    </div>
                </div>

                <Footer/>
            </div>
        )
    }
}

export default withRouter(SearchProductPage);
