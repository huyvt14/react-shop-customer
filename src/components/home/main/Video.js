import { Component } from "react";
import "./Video.scss";

class Video extends Component{
    render(){
        return(
            <div id="main_video__container">
                <video id="main_video--content" autoPlay muted loop playsInline>
                    <source src="static/vid/main_video1.mp4" type="video/mp4" />
                </video>
            </div>
        )
    }
}

export default Video;