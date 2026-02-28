import { Component } from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage"
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import Cart from "./components/cart/Cart";
import Payment from "./components/payment/Payment";
import SearchProductPage from "./pages/SearchProductPage";
import withRouter from "./utils/WithRouter";

class App extends Component {
  render(){
    const { location } = this.props;
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/productsample/:lev/:id" element={<ProductPage key={location.pathname}/>} />
            <Route path="/productdetail/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/searchproduct/:keyword" element={<SearchProductPage />} />
        </Routes>
    );
  } 
}

export default withRouter(App);
