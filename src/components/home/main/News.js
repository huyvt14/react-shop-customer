import { Component } from "react";
import "./News.scss";

class News extends Component{
    constructor(props){
        super(props);
        this.images =["static/img/main_image1.jpg","static/img/main_image2.jpg",
            "static/img/main_image3.jpg", "static/img/main_image4.jpg"
        ];

        this.state =  {"previmg" : this.images[0], "currimg" : this.images[1],
            "nextimg" : this.images[2], "direction": '>'};
    }

    componentDidMount() {
        this.interval = setInterval(() => {
        this.handleChangeImage('>');
        }, 5000);
    }

    componentWillUnmount() {
        clearInterval(this.interval);
    }


    handleChangeImage = (btn) => {
        const track = document.getElementById("main__news--slide-track");
        track.style.transition = "transform 0.5s ease-in-out";
        track.style.transform = btn === ">" ? "translateX(-200vw)" : "translateX(0vw)";

        const onTransitionEnd = () => {
            const stateUpdate = (preState) => {
                const curr = preState.currimg;
                const next = preState.nextimg;
                const prev = preState.previmg;
                const index = this.images.indexOf(btn === ">" ? next : prev);
                const nextIndex = btn === ">"
                    ? (index === this.images.length - 1 ? 0 : index + 1)
                    : (index === 0 ? this.images.length - 1 : index - 1);
                if (btn === ">") {
                    return {
                        previmg: curr,
                        currimg: next,
                        nextimg: this.images[nextIndex],
                        direction: ">",
                    };
                } else {
                    return {
                        nextimg: curr,
                        currimg: prev,
                        previmg: this.images[nextIndex],
                        direction: "<",
                    };
                }
            };
            this.setState(stateUpdate, () => {
                track.style.transition = "none";
                track.style.transform = "translateX(-100vw)";
            });
            track.removeEventListener("transitionend", onTransitionEnd);
        };
        track.addEventListener("transitionend", onTransitionEnd);
    };


    render(){
        return (
            <div id="main_news__container">
                <div id="main__news--slide-track">
                    <img id="main__news--previmage" src={this.state.previmg} alt="news" 
                    className="main__news--slide"/>
                    <img id="main__news--currimage" src={this.state.currimg} alt="news" 
                    className="main__news--slide"/>
                    <img id="main__news--nextimage" src={this.state.nextimg} alt="news" 
                    className="main__news--slide"/>
                </div>
                <span id="main__news--leftbtn" onClick={() => (this.handleChangeImage('<'))}>&#10094;</span>
                <span id="main__news--rightbtn" onClick={() => (this.handleChangeImage('>'))}>&#10095;</span>
            </div>
        )
    }
}

export default News;