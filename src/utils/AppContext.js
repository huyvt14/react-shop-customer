import { Component, createContext } from "react";
import axios from "axios";

export const AppContext = createContext();

class AppProvider extends Component{
    constructor(props){
        super(props);
        this.state = {
            data : [],
            isLoading : true,
        }
    }

    loadData = async () => {
        try{
            const response = await axios.get("http://localhost:8080/home");
            if(response.data){
                this.setState({ data: response.data, isLoading : false });
            }
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    }

    componentDidMount() {
        this.loadData();
    }

    render (){
        return (
            <AppContext.Provider value={{ 
                data: this.state.data, isLoadingContext : this.state.isLoading
            }}>
                {this.props.children}
            </AppContext.Provider>
        );
    }
}

export default AppProvider;