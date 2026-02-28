import { Component } from "react";

import News from "./News";
import Image4 from "./Image4";
import Video from "./Video";
import Image4main from "./Image-2main-center";

class Main extends Component{

    render(){
        return(
            <>
                <News/>
                <Image4main/>
                <Video/>
                <Image4/>
            </>
        )
    }
}

export default Main;