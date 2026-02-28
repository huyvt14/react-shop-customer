import { Component } from "react";
import withRouter from "../../utils/WithRouter";
import axios from "axios";
import UpdateProduct from "./UpdateProduct";
import ConfirmDelete from "./ConfirmDelete";
import "./Cart.scss";

import { CiTrash } from "react-icons/ci";
import {CartContext} from "../../utils/CartContext";
import { CiDeliveryTruck } from "react-icons/ci";

class Cart extends Component{
    static contextType = CartContext;

    constructor(props){
        super(props);
        this.state = { data: [],
            cartSnapshot: [] ,
            isShowUpdate: false,
            isShowDelete: false,
            anableOrder : false,
            id_delete: -1,
            index_update: -1,
            id_update_msp: -1,
            id_update_bt: -1,
            id_update_sp: -1,
        };
        this.isSelectAll = false;
    }

    loadData = async () => {
        const {cart} = this.context;
        const ids = cart.map((item) => item.product_id);
        try{
            const response = await axios.post("http://localhost:8080/home/cart", ids);
            const originaldata = response.data;
            const data = cart.map( i => {
                const item = originaldata.find(pr => i.product_id === pr.id);
                return item ? {...item, quantity: item.soLuong === 0 ? 0 : i.quantity, 
                    isSelected : item.soLuong === 0 ? false : i.isSelected} 
                : {...item, quantity: 0, isSelected : false};
            });

            const indexSelected = cart.findIndex(i => i.isSelected === true); 
            const anableOrder = indexSelected !== -1 ? true : false;
            this.setState({ data: data, anableOrder : anableOrder}, () => {
                });
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    }

    handleOnclickLogo= () =>{
        this.props.navigate("/");
    }
    
    componentDidMount() {
        this.loadData();
    }

    componentDidUpdate(_, prevState) {
        if (this.context.cart !== prevState.cartSnapshot) {
            this.loadData();
            this.setState({ cartSnapshot: this.context.cart });
        }
    }

    formatMoney(number) {
        const num = number + "";
        return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".")+"đ";
    };

    handleOnclickRemoveItem = (id) =>{
        const {removeFromCart} = this.context;
        removeFromCart(id);
    }

    handleOnclickTrash = (id) =>{
        this.setState(prevState => {
            const willShow = !prevState.isShowDelete;
            if (willShow) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "auto";
            }
            return { isShowDelete: willShow, id_delete : id};
        });
    }

    handleOnclickUpdateItem = (index) => {
        return (product_id) => {
            const product = this.state.data[index];
            const item = {product_id : product_id, isSelected : product.isSelected, quantity: product.quantity};
            const {updateItem} = this.context;
            updateItem(product.id, item);
            this.handleOnclickUpdate();
        }
    }

    handleOnclickUpdate = (index, id_msp, id_bt, id_sp) => {
        this.setState(prevState => {
            const willShow = !prevState.isShowUpdate;
            if (willShow) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "auto";
            }
            return { isShowUpdate: willShow, index_update : index,
                id_update_msp : id_msp, id_update_bt : id_bt, id_update_sp : id_sp};
        });
    }

    handleUpdateQuantityCartContext= (id, quantity) => {
        const {updateQuantity} = this.context;
        updateQuantity(id, quantity);
    }

    setQuantity = (id, quantity) => {
        const data = [...this.state.data];
        const index = this.state.data.findIndex((item) => item.id === id);
        data[index] = {...data[index], quantity : quantity};
        this.setState({data:data});
        this.handleUpdateQuantityCartContext(id, quantity);
    }

    getOriginalPrice=()=>{
        return this.state.data.reduce((total, item) => {
            return item.isSelected ? total + item.bienThe.gia * item.quantity : total;
        }, 0);
    }

    getDiscountAmount = () => {
        return this.state.data.reduce((total, item) => {
            return item.bienThe.giamGia !==0 && item.isSelected ? total + item.bienThe.gia * item.bienThe.giamGia * item.quantity : total;
        }, 0);
    }

    handleOnclickSelect = (index) =>{
        this.setState(prevState => {
            const newData = [...prevState.data];
            const item = newData[index];
            const isSelected = !item.isSelected;
            if(isSelected === false) this.isSelectAll = false;
            newData[index] = { ...item, isSelected: isSelected };
            
            this.handleUpdateSlectedCartContext(item.id, isSelected);

            return { data: newData};
        },
        () => { 
                const indexSelected = this.state.data.findIndex(i => i.isSelected===true); 
                const anableOrder = indexSelected !== -1 ? true : false;
                this.setState({anableOrder:anableOrder});
            });
    }

    handleUpdateSlectedCartContext=(id, isSelected)=>{
        const {updateSelected} = this.context;
        updateSelected(id, isSelected);
    }

    handleOnclickSelectAll= () =>{
        const state = !this.isSelectAll;
        this.isSelectAll = state;
        let newData= [];
        if(state === true){
            newData = this.state.data.map(
                (item) => { 
                    this.handleUpdateSlectedCartContext(item.id, true);
                    return ({...item, isSelected : item.quantity === 0 ? false :true})});
        }
        else{
            newData = this.state.data.map((item) => {
                this.handleUpdateSlectedCartContext(item.id, false);
                return ({...item, isSelected : state});
            });
        }
        
        this.setState({data:newData, anableOrder: state});
    }

    getDataIsSelected= () => {
        const data = this.state.data.filter(item => item.isSelected === true);
        return data;
    }

    handleOnclickOrder=()=>{
        const data = this.getDataIsSelected();
        this.props.navigate("/payment",{ state : data });
    }


    render(){
        const discountAmount = this.getDiscountAmount();
        const originalPrice = this.getOriginalPrice();
        const salePrice = originalPrice - discountAmount;

        return (
            <div id="cart__container">
                <div id="cart__update_product">
                    {
                        this.state.isShowUpdate &&  <UpdateProduct handleOnclickExitUpdate = {this.handleOnclickUpdate}
                            id_bt = {this.state.id_update_bt} id_msp = {this.state.id_update_msp} id_sp = {this.state.id_update_sp}
                            handleOnclickUpdateItem = {this.handleOnclickUpdateItem(this.state.index_update)}/>
                    }
                </div>

                <div id="cart__delete_product">
                    {
                        this.state.isShowDelete &&  <ConfirmDelete handleOnclickExitTrash = {this.handleOnclickTrash}
                            id = {this.state.id_delete}
                            handleOnclickRemoveItem = {this.handleOnclickRemoveItem}/>
                    }
                </div>

                <div id = "cart_container__header">
                    <img id = "cart_container__header--logo_image" onClick={this.handleOnclickLogo}
                        src = "http://localhost:3000/static/img/yody.svg" alt ="anh yody"/>
                </div>
                <div id = "cart_container__title">Giỏ hàng</div>
                <div id = "cart_container_content">
                    <div id = "cart_container_content__left">
                        <div id = "cart_container_content__left--selectAll">
                            <input type="checkbox" onClick={this.handleOnclickSelectAll} checked = {this.isSelectAll} onChange={()=>{}}
                                className = "cart_container_content__left_item--select"/>
                            <span id = "cart_container_content__left--selectAll_text">Chọn tất cả</span>
                        </div>
                        {this.state.data.map((item, index) => (
                            item.quantity === 0 ? 
                                (<div  key = {index} className = "cart_container_content__left_item" >
                                <input type="checkbox" 
                                    className = "cart_container_content__left_item--select-blur" checked = {item.isSelected} disabled/>
                                <div className = "cart_container_content__left_img-ann">
                                    <p className = "cart_container_content__left_outofstock">Hết hàng!</p>
                                    <img className = "cart_container_content__left_item--image" src={item.bienThe.duongDanAnh} alt="ảnh"/>
                                </div>
                                
                                <div className = "cccl_item__left--blur">
                                    <div>
                                        <p className = "cccl_item__left--name">{item.bienThe.mauSanPham.ten}</p>
                                        <p className = "cccl_item__left--color_size-blur" >
                                            <span >{item.bienThe.mauSac.ten},&nbsp;</span>
                                            <span >{item.kichThuoc.ten}&nbsp;</span>
                                        </p>
                                    </div>
                                    <div className = "cccl_item__left--quantity">
                                    </div>
                                </div>
                                <div className = "cccl_item__right">
                                    <span className = "cccl_item__right--rush" onClick={() => this.handleOnclickTrash(item.id)}><CiTrash size={20}/></span>
                                    {
                                        item.bienThe.giamGia !== 0 ? 
                                        (<div>
                                            <p className = "cccl_item__right--sale_original cccl_item__right--price_blur">{this.formatMoney(item.bienThe.gia)}</p>
                                            <p className = "cccl_item__right--sale cccl_item__right--price_blur">{this.formatMoney(item.bienThe.gia*(1-item.bienThe.giamGia))}</p>
                                        </div>)
                                        :
                                        (<p className = "cccl_item__right--price_blur">{this.formatMoney(item.bienThe.gia)}</p>)
                                    }
                                </div>
                            </div>)
                                :
                                (<div  key = {index} className = {item.soLuong === 0 ? 
                                "cart_container_content__left_item  cart_container_content__left_item--blur" : "cart_container_content__left_item"}>
                                <input type="checkbox" onClick= {() => this.handleOnclickSelect(index) }
                                    className = "cart_container_content__left_item--select" checked = {item.isSelected} onChange={()=>{}}/>
                                <img className = "cart_container_content__left_item--image" src={item.bienThe.duongDanAnh} alt="ảnh"/>
                                <div className = "cccl_item__left">
                                    <div>
                                        <p className = "cccl_item__left--name">{item.bienThe.mauSanPham.ten}</p>
                                        <p className = "cccl_item__left--color_size" 
                                            onClick={()=>this.handleOnclickUpdate(index, item.bienThe.mauSanPham.id, item.bienThe.id, item.id)}>
                                            <span >{item.bienThe.mauSac.ten},&nbsp;</span>
                                            <span >{item.kichThuoc.ten}&nbsp;</span>
                                        </p>
                                    </div>
                                    <div className = "cccl_item__left--quantity">
                                        <Quantity setQuantity={this.setQuantity} quantity = {item.quantity} id ={item.id}/>
                                    </div>
                                </div>
                                <div className = "cccl_item__right">
                                    <span className = "cccl_item__right--rush" onClick={() => this.handleOnclickTrash(item.id)}><CiTrash size={20}/></span>
                                    {
                                        item.bienThe.giamGia !== 0 ? 
                                        (<div>
                                            <p className = "cccl_item__right--sale_original cccl_item__right--price">{this.formatMoney(item.bienThe.gia)}</p>
                                            <p className = "cccl_item__right--sale cccl_item__right--price">{this.formatMoney(item.bienThe.gia*(1-item.bienThe.giamGia))}</p>
                                        </div>)
                                        :
                                        (<p className = "cccl_item__right--price">{this.formatMoney(item.bienThe.gia)}</p>)
                                    }
                                    
                                </div>
                            </div>)
                        ))}
                    </div>

                    <div id = "cart_container_content__right">
                        <p id = "cart_container_content__right--title">Chi tiết đơn hàng</p>

                        <p id = "cart_container_content__right--price">
                            <span>Tổng tiền</span><span className="cart_container_content__price">{this.formatMoney(originalPrice)}</span>
                        </p>

                        <p id = "cart_container_content__right--sale">
                            <span>Giảm giá</span><span className="cart_container_content__price">{this.formatMoney(discountAmount)}</span>
                        </p>
                        <p id = "cart_container_content__right--price">
                            <span>Thành tiền</span>
                            <span id = "cart_container_content__right--underline" className="cart_container_content__price">{this.formatMoney(salePrice)}</span>
                        </p>
                        <span id = "cart_container_content__right--saving" className="cart_container_content__price">Tiết kiệm:&nbsp;{this.formatMoney(discountAmount)}</span>
                        {
                            salePrice >= 498000 ? (<p>Đơn được miễn phí vận chuyển nhé!</p>) 
                            :
                            (<p id = "cart_container_content__right--ship"><CiDeliveryTruck size={20}/>&nbsp;&nbsp;Đơn từ 498k được miễn phí vận chuyển nhé!</p>)
                        }
                        {
                            this.state.anableOrder ? 
                            (
                                <div id = "cart_container_content__right--order" 
                                    onClick={this.handleOnclickOrder}>
                                    Đặt hàng
                                </div>
                            )
                            :
                            (
                                <div id = "cart_container_content__right--order_unable">Đặt hàng</div>
                            )
                        }
                    </div>
                </div>
            </div>
        )
    }
}

export default withRouter(Cart);

export class Quantity extends Component{
    constructor(props){
        super(props);

        this.state = {
            quantity : this.props.quantity,
            id : this.props.id,
        }
    }

    handleOnclikDecreaseQuantity=()=>{
        this.state.quantity === 1 ? this.setState({quantity:1}) : this.setState(
           (prevState) => ({quantity: prevState.quantity - 1})
            ,() => this.props.setQuantity(this.state.id, this.state.quantity));
    }

    handleOnclikIncreaseQuantity=()=>{
        this.setState((prevState) => ({quantity: prevState.quantity < 20 ? prevState.quantity + 1 : 20})
            ,() => this.props.setQuantity(this.state.id, this.state.quantity));
    }

    handleOnchageQuantity=(e)=>{
        let input = e.target.value;
        if (/^\d*$/.test(input)) {
            if(input > 20 ) input = 20;
            this.setState({quantity : Number(input)}, 
                () => this.props.setQuantity(this.state.id, this.state.quantity));
        }
        else{
            this.setState({quantity:1});
        }
    }

    render(){
        return(
            <div id="cart__addtocart--quantity">
                <span id="cart__addtocart--decrease" onClick={this.handleOnclikDecreaseQuantity}>─</span>
                <input type="text" id="cart__addtocart--input" onChange={this.handleOnchageQuantity} 
                    value={this.state.quantity} autoComplete="off"/>
                <span id="cart__addtocart--increase" onClick={this.handleOnclikIncreaseQuantity}>+</span>
            </div>
        )
    }
}