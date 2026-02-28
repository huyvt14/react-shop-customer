import { Component } from "react";
import "./Image4.scss";

class Image4 extends Component{
    render(){
        return(
            <>
                <p className="main_image--title">CÁC BST NỔI BẬT TẠI YODY</p>
                <div id="main_image4__container">
                    <img className="main__image4" src="static/img/main_image4_1.jpg" alt=""/>
                    <img className="main__image4" src="static/img/main_image4_2.jpg" alt=""/>
                    <img className="main__image4" src="static/img/main_image4_3.jpg" alt=""/>
                    <img className="main__image4" src="static/img/main_image4_4.jpg" alt=""/>
                </div>
            </>
        )
    }
}
export default Image4;