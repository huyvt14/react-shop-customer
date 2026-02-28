import { Component } from "react";
import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import Main from "../components/home/main/Main";
import withRouter from "../utils/WithRouter";
import "./HomePage.scss";
import { CartContext } from "../utils/CartContext";

class HomePage extends Component {
    static contextType = CartContext;

    constructor(props) {
        super(props);
        this.state = { showMessage: false, message: "", messageFromURL: "" };

        const queryParams = new URLSearchParams(this.props.location.search);
        const message = queryParams.get("message") || "";
        this.state.messageFromURL = message;
    }

    componentDidMount() {
        this.handleMessage(this.state.messageFromURL);
    }

    handleMessage = (message)=> {
        const { removeFromCart } = this.context;
        if (message) {
        const check = message.substring(0, 1);
        if (check === "1") {
            const strings = message.substring(2).split("/");
            strings.forEach(id => removeFromCart(Number(id)));
            this.setState({ showMessage: true, message: "Thanh toán thành công" }, () => {
                setTimeout(() => this.setState({ showMessage: false }), 2000);
            });
        } else {
            this.setState({ showMessage: true, message: "Lỗi! Thanh toán thất bại" }, () => {
                setTimeout(() => this.setState({ showMessage: false }), 2000);
            });
        }
        }
    }

    render() {
        return (
            <div id="homepage_container">
            {this.state.showMessage && (
                <div id="homepage_container--message">
                    <Message content={this.state.message} />
                </div>
            )}
            <Header />
            <Main />
            <Footer />
            </div>
        )
    }
}

export default withRouter(HomePage);

export class Message extends Component {
  render() {
    const content = this.props.content;
    return (
      <div id="message_container">
        <p id="message_container--content">{content}</p>
      </div>
    );
  }
}
