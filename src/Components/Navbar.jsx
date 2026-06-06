import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";

import logo from "../assets/logo.png";
import cart_icon from "../assets/cart_icon.png";

import {
  House,
  Shirt,
  UserRound,
  Baby
} from "lucide-react";

import { ShopContext } from "../Context/ShopContext";

const Navbar = () => {

  const [menu, setMenu] = useState("shop");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { getTotalCartItems, notification } =
    useContext(ShopContext);

  return (
    <>
      <div className="navbar">

        <div className="nav-logo">
          <Link to="/">
            <img src={logo} alt="" />
          </Link>

          <Link style={{ textDecoration: "none" }} to="/">
            <p>VELOURA</p>
          </Link>
        </div>

        <ul className={`nav-menu ${mobileOpen ? "active" : ""}`}>

          <li onClick={() => setMenu("shop")}>
            <Link to="/">
              <House size={22} />
              <span>Shop</span>
            </Link>
          </li>

          <li onClick={() => setMenu("men")}>
            <Link to="/men">
              <Shirt size={22} />
              <span>Men</span>
            </Link>
          </li>

          <li onClick={() => setMenu("women")}>
            <Link to="/women">
              <UserRound size={22} />
              <span>Women</span>
            </Link>
          </li>

          <li onClick={() => setMenu("kids")}>
            <Link to="/kids">
              <Baby size={22} />
              <span>Kids</span>
            </Link>
          </li>

        </ul>

        <div className="nav-right">

          {/* ONLY ONE CART (IMAGE) */}
          <div className="nav-cart-container">
            <Link to="/cart">
              <img src={cart_icon} alt="" />
            </Link>

            {getTotalCartItems() > 0 && (
              <div className="nav-count">
                {getTotalCartItems()}
              </div>
            )}
          </div>

          <div
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </div>

      {notification && (
        <div className="cart-notification">
          {notification}
        </div>
      )}
    </>
  );
};

export default Navbar;