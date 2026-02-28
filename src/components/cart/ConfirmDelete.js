import { Component } from "react";
import { CiTrash } from "react-icons/ci";
import "./ConfirmDelete.scss";

class ConfirmDelete extends Component{
    constructor(props){
        super(props);
        this.state = {id:this.props.id}
    }

    handleOnclickExitTrash = () => {
        this.props.handleOnclickExitTrash(-1);
    }

    handleOnclickRemoveItem = () => {
        this.props.handleOnclickRemoveItem(this.state.id);
        this.handleOnclickExitTrash();
    }

    render(){
        return (
            <div id = "confirm_container" className="fade-in-scale">
                <div id = "confirm_container__header">
                    <span id = "confirm_container--title">Xóa sản phẩm</span>
                    <span id = "confirm_container--close_x" onClick={this.handleOnclickExitTrash}>x</span>
                </div>
                <div id = "confirm_container__body">
                    <div><CiTrash size={40} color="rgb(225, 86, 86)"/></div>
                    <p>Bạn có chắc muốn xoá sản phẩm này không?</p>
                </div>
                <div id = "confirm_container__footer">
                    <p id = "confirm_container__footer--no" onClick={this.handleOnclickExitTrash}>Không</p>
                    <p id = "confirm_container__footer--delete" onClick={this.handleOnclickRemoveItem}>Xóa</p>
                </div>
            </div>
        )
    }
}

export default ConfirmDelete;