import { Component } from "react";
import "./SizeGuide.scss";

class SizeGuide extends Component{
    constructor(props) {
        super(props);
        this.state = {"selected" : "male"};
    }

    handleOnclickSelect=(name)=>{
        this.setState({"selected" : name});
    }

    handleDisplay=(name)=>{
        switch (name){
            case "male":
                return <Male/>
            case "female":
                return <Female/>
            case "child":
                return <Child/>
            case "accessory":
                return <Accessory/>
            default:
                return <Male/>
        }
    }

    render(){
        return (
            <div id="sizeguide__container">
                <div id="sizeguide__container--header">
                    <span id="sizeguide__container--header_name"><b>Bảng kích thước</b></span>
                    <span onClick={this.props.handleOnclickExitSizeGuide} id="sizeguide__container--header_exit">X</span>
                </div>
                <hr/>
                <div id="sizeguide__container--navigation">
                    <span className={this.state.selected === "male" ? 
                    "sizeguide__navigation--item sizeguide__navigation--item_selected" : "sizeguide__navigation--item" }
                        onClick = {()=>{this.handleOnclickSelect("male")}}>
                        Nam
                    </span>
                    
                    <span className={this.state.selected === "female" ? 
                    "sizeguide__navigation--item sizeguide__navigation--item_selected" : "sizeguide__navigation--item" }
                        onClick = {()=>{this.handleOnclickSelect("female")}}>
                        Nữ
                    </span>

                    <span className={this.state.selected === "child" ? 
                    "sizeguide__navigation--item sizeguide__navigation--item_selected" : "sizeguide__navigation--item" }
                        onClick = {()=>{this.handleOnclickSelect("child")}}>
                        Trẻ em
                    </span>
                    <span className={this.state.selected === "accessory" ? 
                    "sizeguide__navigation--item sizeguide__navigation--item_selected" : "sizeguide__navigation--item" }
                        onClick = {()=>{this.handleOnclickSelect("accessory")}}>
                        Phụ kiện
                    </span>
                </div>

                <div id="sizeguide__container--content">
                    {this.handleDisplay(this.state.selected)}
                </div>
            </div>
        )
    }
}

export default SizeGuide;

export class Male extends Component{
    render(){
        return (
            <div className="sizeguide__item--container">
                <img className="sizeguide__item--image"
                    src="http://localhost:3000/static/img/kt-nam.png" alt="kt nam" />
            </div>
        )
    }
}

export class Female extends Component{
    render(){
        return (
            <div className="sizeguide__item--container">
                <img className="sizeguide__item--image"
                    src="http://localhost:3000/static/img/kt-nu.png" alt="kt nu" />
            </div>
        )
    }
}

export class Child extends Component{
    render(){
        return (
            <div className="sizeguide__item--container">
                <img className="sizeguide__item--image"
                    src="http://localhost:3000/static/img/kt-treem.png" alt="kt tre em" />
            </div>
        )
    }
}

export class Accessory extends Component{
    render(){
        return (
            <div className="sizeguide__item--container">
                <img className="sizeguide__item--image"
                    src="http://localhost:3000/static/img/kt-phukien.png" alt="kt phu kien" />
            </div>
        )
    }
}