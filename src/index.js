import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; 
import reportWebVitals from './reportWebVitals';
import App from './App';
import AppProvider from "./utils/AppContext";
import CartProvider from './utils/CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppProvider>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </AppProvider>
);

reportWebVitals();
