import axios from "axios";
import { Component } from "react";
import "./UpdateProduct.scss";

class UpdateProduct extends Component {
    constructor(props) {
        super(props);

        this.state = {
            loading: true,
            allData: null,
            bienThe: {
                duongDanAnh: "",
                mauSac: {},
                dsSanPham: []
            },
            sanPham: {
                id: null,
                kichThuoc: {}
            }
        };
    }

    loadData = async () => {
        try {
            this.setState({loading: false,});
            const url="http://localhost:8080/home/mausanphamv2/" + this.props.id_msp;
            const response = await axios.get(url);
            const allData = response.data;
            console.log("allData", allData);
            const defaultBienThe = allData.dsBienThe.find(bt => bt.id === this.props.id_bt);
            const defaultSanPham = defaultBienThe.dsSanPham.find(sp => sp.id === this.props.id_sp);;

            this.setState({
                loading: false,
                allData: allData,
                bienThe: defaultBienThe,
                sanPham: defaultSanPham
            });
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            this.setState({loading: false,});
        }
    };

    componentDidMount() {
        this.loadData();
    }

    handleClickSelectColor = (index) => {
        const selectedBienThe = this.state.allData.dsBienThe[index];
        const sanPham = selectedBienThe.dsSanPham.find(sp => sp.kichThuoc.id === this.state.sanPham.kichThuoc.id);
        if(sanPham && sanPham.soLuong !==0){
            this.setState({
                bienThe: selectedBienThe,
                sanPham: sanPham,
            });
        }
        else{
            const sanPham = selectedBienThe.dsSanPham.find(sp => sp.soLuong > 0);
            this.setState({
                bienThe: selectedBienThe,
                sanPham: sanPham,
            });
        }
        
    };

    checkQuantityOfBienThe=(bienThe)=>{
        const sanPham = bienThe.dsSanPham.find(sp => sp.soLuong !==0);
        return (sanPham);
    }

    handleClickSelectSize = (index) => {
        const selectedSanPham = this.state.bienThe.dsSanPham[index];
        this.setState({ sanPham: selectedSanPham });
    };

    render() {
        const { loading, bienThe, sanPham, allData } = this.state;

        if (loading) {
            return <div>Đang tải dữ liệu...</div>;
        }

        return (
            <div id="update_container">
                <div id="update_container__header">
                    <span>Cập nhật sản phẩm</span>
                    <span id="update_container__header--exit"
                        onClick={this.props.handleOnclickExitUpdate}
                    >
                        x
                    </span>
                </div>

                <div id="update_container__body">
                    <div id="update_container__content">
                        <img
                            id="update_container__content--image"
                            src={bienThe.duongDanAnh || "a"}
                            alt="ảnh"
                        />
                        <div>
                            <p className="update_container__content--name">
                                {allData?.ten}
                            </p>
                            <p className="update_container__content--color_size">
                                <span>{bienThe.mauSac?.ten},&nbsp;</span>
                                <span>{sanPham?.kichThuoc?.ten}&nbsp;</span>
                            </p>
                        </div>
                    </div>

                    <div id="update_container__color">
                        <span>Màu sắc: {bienThe.mauSac?.ten}</span>
                        <div id="update_container__color--row">
                            {allData?.dsBienThe?.map((item, index) => (
                                !this.checkQuantityOfBienThe(item) ? 
                                (
                                    <div className="update_container__color--cell" key={index}>
                                        <span className="update_container__color--line">/</span>
                                        <img
                                        className="update_container__color--item update_container__color--item--ofs"
                                        alt=""
                                        key={index}
                                        style={{
                                            border:
                                                bienThe.mauSac?.id === item.mauSac?.id
                                                    ? "2px solid yellow"
                                                    : "1px solid wheat"
                                        }}
                                        src={item.mauSac.duongDanAnh || "a"}/>
                                    </div>
                                )
                                :
                                (
                                    <img
                                    className="update_container__color--item"
                                    alt=""
                                    key={index}
                                    style={{
                                        border:
                                            bienThe.mauSac?.id === item.mauSac?.id
                                                ? "2px solid yellow"
                                                : "1px solid wheat"
                                    }}
                                    onClick={() => this.handleClickSelectColor(index)}
                                    src={item.mauSac.duongDanAnh || "a"}/>
                                )
                            ))}
                        </div>
                    </div>

                    <div id="update_container__size">
                        <span id="update_container__size--title">
                            Kích thước: {sanPham?.kichThuoc?.ten}
                        </span>
                        <div id="update_container__size--row">
                            {bienThe?.dsSanPham?.map((item, index) => (
                                item.soLuong === 0 ? (
                                    <div className="product__size--cell" key={index}>
                                        <span className="product__size--line">/</span>
                                        <span
                                            className="product__size--item product__size--item--ofs"
                                            key={index}
                                            style={{
                                                border:
                                                    sanPham?.kichThuoc?.id === item.kichThuoc?.id
                                                        ? "2px solid yellow"
                                                        : "1px solid wheat"
                                            }}
                                        >
                                            {item.kichThuoc?.ten}
                                        </span>
                                    </div>
                                    
                                )
                                :
                                (
                                <span
                                    className="product__size--item"
                                    key={index}
                                    style={{
                                        border:
                                            sanPham?.kichThuoc?.id === item.kichThuoc?.id
                                                ? "2px solid yellow"
                                                : "1px solid wheat"
                                    }}
                                    onClick={() => this.handleClickSelectSize(index)}
                                >
                                    {item.kichThuoc?.ten}
                                </span>
                                )
                            ))}
                        </div>
                    </div>

                    <div
                        id="update_container__update_btn"
                        onClick={() => this.props.handleOnclickUpdateItem(sanPham?.id)}
                    >
                        Cập nhật
                    </div>
                </div>
            </div>
        );
    }
}

export default UpdateProduct;
