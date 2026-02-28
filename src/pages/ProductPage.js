import { Component } from "react";
import axios from "axios";

import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import Product from "../components/product/Product";
import withRouter from "../utils/WithRouter";
import "./ProductPage.scss";

class ProductPage extends Component{

    constructor(props){
        super(props);
        const level = Number(this.props.params.lev);
        const id = Number(this.props.params.id);

        this.state = { dataProductSample : [], level: level, sequence : [], options: [],
            page: 0,
            size: 4,
            totalPages: 0,
            loading: false,
            hasMore: true,
            id: id,
        };
    }

    load_product_sample_data = async (id, reset) => {
        try{
            this.setState({ loading: true });
            if(reset) {
                this.setState({ dataProductSample: [], page : 0});
            }
            const url = 
            "http://localhost:8080/home/mausanpham/dongsanpham/" + id;
            const response = await axios.get(url);
            const newProducts = response.data.dsMauSanPham;
            this.setState({
                dataProductSample: newProducts,
                level : 3, sequence : response.data.sequence,
                options: response.data.options, id: id, hasMore: false,
                loading: false,
            });
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            this.setState({ loading: false });
        }
    }

    load_product_type_data = async (id, reset) => {
        try {
            const { page, size } = this.state;

            let currentPage = page;
            let currentData = this.state.dataProductSample;

            if (reset) {
                this.setState({ dataProductSample: [], page: 0, loading: true });
                currentPage = 0;
                currentData = [];
            } else {
                this.setState({ loading: true });
            }

            const url = `http://localhost:8080/home/mausanpham/loaisanpham/${id}/${currentPage}/${size}`;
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
                level: 2,
                sequence: response.data.sequence,
                options: response.data.options,
                id: id
            });

        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            this.setState({ loading: false });
        }
    };
    load_product_category_data = async (id, reset) => {
        try {
            const { page, size } = this.state;

            let currentPage = page;
            let currentData = this.state.dataProductSample;

            if (reset) {
                this.setState({ dataProductSample: [], page: 0, loading: true });
                currentPage = 0;
                currentData = [];
            } else {
                this.setState({ loading: true });
            }

            const url = `http://localhost:8080/home/mausanpham/danhmuc/${id}/${currentPage}/${size}`;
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
                level: 1,
                sequence: response.data.sequence,
                options: response.data.options,
                id: id
            });

        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            this.setState({ loading: false });
        }
    };

    loadData = () => {
        const {totalPages, page, id, level} = this.state;
        if (totalPages && page >= totalPages) return;

        if(level === 1){
            this.load_product_category_data(id, false);
        }
        if(level === 2){
            this.load_product_type_data(id, false);
        }
        if(level === 3){
            this.load_product_sample_data(id, false);
            this.setState({hasMore: false});
        }
    }

    componentDidMount(){
        this.loadData();
        this.setLastLinkCursor();
        window.addEventListener("scroll", this.handleScroll);
    }

    componentWillUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
    }

    componentDidUpdate() {
        this.setLastLinkCursor();
    }

    handleScroll = () => {
        const {hasMore, loading} = this.state;
        if (!hasMore || loading) return;
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        if (scrollTop + clientHeight >= scrollHeight -250) {
            this.loadData();
        }
    };

    setLastLinkCursor = () => {
        const items = document.querySelectorAll(".product_page_navigation__link--name");
        if (items.length > 0) {
        items.forEach(item => {
            item.style.cursor = "pointer";
        });
        items[items.length - 1].style.cursor = "default";
        }
    };

    handleOnclickTrangChu=()=>{
        this.props.navigate("/");
    }

    checkSelect=(id)=>{
        if(this.state.level===3){
            if(this.state.sequence[2].id === id)return true;
            return false;
        }
        else{
            return false
        }
    }

    handleOnclickLink=(index, id)=>{
        switch(index){
            case 0:
                this.load_product_category_data(id, true);
                break;
            case 1:
                this.load_product_type_data(id, true);
                break;
            default:
                break;
        }
    }

    handleOnclickOptionLink=(id)=>{
        switch(this.state.level){
            case 1:
                this.load_product_type_data(id, true);
                break;

            case 2:
                this.load_product_sample_data(id, true);
                break;

            case 3:
                this.load_product_sample_data(id, true);
                break;

            default:
                break;
        }
    }

    render(){
        return (
            ((!this.state.loading && !this.state.hasMore) || this.state.hasMore) &&
            (<div>
                <Header product_page = {true}/>
                <div id = "product_page_main">
                    <div id="product_page__navigation">
                        <div id="product_page__navigation--link">
                            <span onClick={this.handleOnclickTrangChu} className="product_page_navigation__link--home">
                                Trang chủ
                            </span>
                            {Array.isArray(this.state.sequence)&&this.state.sequence.map((item, index) => (
                                <span key={index}>
                                    <span>&nbsp;/&nbsp;</span>
                                    <span onClick={()=> this.handleOnclickLink(index, item.id)}
                                        className="product_page_navigation__link--name">
                                        {item.ten}
                                    </span>
                                </span>
                            ))}
                        </div>

                        <hr className="product_page--hr"/>

                        <div id="product_page__navigation--options">
                            {Array.isArray(this.state.options)&&this.state.options.map((item, index) => (
                                <span key={index} className="product_page_navigation__optionLink"
                                    style={{backgroundColor: this.checkSelect(item.id) ? "rgba(245, 190, 114, 0.76)" : "white"}}>
                                    <span onClick={() => this.handleOnclickOptionLink(item.id)}
                                        className="product_page_navigation__optionLink--name" >
                                            {item.ten}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>

                    <hr className="product_page--hr"/>

                    <div id = "product_page__content">
                        {
                            Array.isArray(this.state.dataProductSample) && this.state.dataProductSample.map((item, index) => (
                                <div key={index} className = "product_page__content--item">
                                    {<Product data={item}/> }
                                </div>
                            ))
                        }
                    </div>
                </div>

                <Footer/>
            </div>)
        )
    }
}

export default withRouter(ProductPage);