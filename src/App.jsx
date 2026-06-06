import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Product from "./Pages/Product";
import Category from "./Pages/Category";
import Footer from "./Components/Footer";
import ShopContextProvider from "./Context/ShopContext";
import men_banner from "./assets/banner_mens.jpeg";
import women_banner from "./assets/banner_women.jpeg";
import kid_banner from "./assets/banner_kids.jpeg";
import Checkout from "./Pages/CheckOut";
import Payment from "./Pages/Payment";
import OrderSuccess from "./Pages/Success";

const App = () => {
  return (
    <>
      <Router>       
        <ShopContextProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/men"element={<Category banner={men_banner} category="men" />}/>
            <Route path="/women" element={<Category banner={women_banner} category="women" />}/>
            <Route path="/kids" element={<Category banner={kid_banner} category="kid" />}/>
            <Route path="/product" element={<Product />} />
            <Route path="/product/:id" element={<Product/>}/>
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout/>} />
            <Route path="/payment" element={<Payment/>}/>
            <Route path="/success" element={<OrderSuccess/>}/>
            <Route path="/login" element={<Login />} />
          </Routes>
        </ShopContextProvider>
        <Footer />
      </Router>
    </>
  );
};

export default App;
