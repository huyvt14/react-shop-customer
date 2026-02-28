import { Component } from "react";
import "./Image-2main-center.scss";

class Image4main extends Component{
    render(){
        return(
            <>
                <p className="main_image--title">BST POLO COOL 2025</p>
                <div id="main_image2main_container">
                    <img className="main__image2main outside1" src="static/img/main_image4_2center1.jpg" alt="anh1"/>
                    <img className="main__image2main center" src="static/img/main_image4_2center2.jpg" alt="anh2"/>
                    <img className="main__image2main center" src="static/img/main_image4_2center3.jpg" alt="anh3"/>
                    <img className="main__image2main outside2" src="static/img/main_image4_2center4.jpg" alt="anh4"/>
                </div>
            </>
        )
    }
}

export default Image4main;