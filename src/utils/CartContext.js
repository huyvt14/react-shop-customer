import { Component, createContext } from "react";

export const CartContext = createContext();

export default class CartProvider extends Component{
    constructor(props){
        super(props);
        const saved = localStorage.getItem("cart");
        this.state = {
            cart: saved ? JSON.parse(saved) : [],
        };
    }

    componentDidUpdate(_, prevState) {
        if (prevState.cart !== this.state.cart) {
            localStorage.setItem("cart", JSON.stringify(this.state.cart));
        }
    }

    addToCart = (item) => {
        this.setState( prevState => {
            const product_id_in_cart = this.state.cart.findIndex(i => i.product_id === item.product_id);
            if(product_id_in_cart === -1){
                return {cart : [...prevState.cart, item]};
            }
            else{
                const updateCart = [...prevState.cart];
                updateCart[product_id_in_cart] = 
                {...updateCart[product_id_in_cart], quantity : updateCart[product_id_in_cart].quantity + item.quantity};
                return {cart : updateCart};
            }
        })
    }

    removeFromCart = (id) => {
        this.setState(prevState => ({cart : prevState.cart.filter((item) => (item.product_id !== id))}));
    }

    updateItem = (id, item) => {
        this.setState(prevState => {
            const cart = prevState.cart.map(c => {
                if (c.product_id === id) {
                    return {
                        ...c,
                        product_id: item.product_id,
                        quantity: item.quantity,
                        isSelected : item.isSelected
                    };
                }
                return c;
                });
            return { cart };
        });
    };

    updateQuantity = (id, quantity) => {
        this.setState(prevState => {
            const cart = prevState.cart.map(c => {
                if (c.product_id === id) {
                    return {
                        ...c,
                        quantity: quantity
                    };
                }
                return c;
                });
            return { cart };
        });
    };

    updateSelected = (id, isSelected) => {
        this.setState(prevState => {
            const cart = prevState.cart.map(c => {
                if (c.product_id === id) {
                    return {
                        ...c,
                        isSelected: isSelected
                    };
                }
                return c;
                });
            return { cart };
        });
    };


    clearCart = () =>{
        this.setState({cart : []});
    }

    render() {
    const { children } = this.props;
    const { cart } = this.state;
    const { addToCart, removeFromCart, clearCart, updateItem,
            updateQuantity, updateSelected} = this;

    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, clearCart,
            updateItem, updateQuantity, updateSelected}}>
            {children}
        </CartContext.Provider>
    );
  }
}