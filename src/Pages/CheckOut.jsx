import React, { useContext } from "react";
import "../css/CheckOut.css";

import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

  const navigate = useNavigate()

  const {
    all_product,
    cartItems,
  } = useContext(ShopContext);

  const getTotalAmount = () => {

    let total = 0;

    all_product.forEach((item) => {

      const qty = cartItems[item.id];

      if (qty > 0) {
        total += item.new_price * qty;
      }
    });

    return total;
  };

  const shipping = 0;

  const discount = getTotalAmount() * 0.1;

  const finalTotal =
    getTotalAmount() + shipping - discount;

  return (
    <div className="checkout-page">
      <div className="checkout-top">

        <div className="secure">
          <ShieldCheck size={18} />
          <p>Secure Checkout</p>
        </div>

      </div>


      <div className="checkout-container">


        <div className="checkout-left">


          <div className="form-section">

            <h3>Contact Information</h3>

            <input
              type="email"
              placeholder="Email address"
            />

          </div>

          <div className="form-section">

            <h3>Shipping Address</h3>

            <div className="input-group">
              <input type="text" placeholder="Full Name" />
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Address Line 1"
              />
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Address Line 2"
              />
            </div>

            <div className="input-group">

              <input type="text" placeholder="City" />

            </div>

            <div className="input-group">

              <input
                type="text"
                placeholder="ZIP / Postal Code"
              />
            </div>


          </div>

        </div>

        {/* RIGHT */}

        <div className="checkout-right">

          <h2>Order Summary</h2>

          {/* PRODUCTS */}

          {all_product.map((item) => {

            const qty = cartItems[item.id];

            if (qty > 0) {

              return (

                <div
                  className="summary-product"
                  key={item.id}
                >

                  <img src={item.image} alt="" />

                  <div className="summary-info">

                    <h4>{item.name}</h4>

                    <p>Quantity: {qty}</p>

                    <span>
                      ₹{item.new_price} each
                    </span>

                  </div>

                  <h3>
                    ₹{item.new_price * qty}
                  </h3>

                </div>
              );
            }

            return null;
          })}

          {/* PRICE DETAILS */}

          <div className="price-details">

            <div className="price-row">
              <p>Subtotal</p>
              <span>₹{getTotalAmount()}</span>
            </div>

            <div className="price-row">
              <p>Shipping</p>
              <span>₹{shipping}</span>
            </div>

            <div className="price-row discount">
              <p>Discount</p>
              <span>-₹{discount}</span>
            </div>

          </div>

          {/* TOTAL */}

          <div className="total-row">

            <h2>Total</h2>

            <h1>₹{finalTotal}</h1>

          </div>

            <button className="payment-btn" onClick={() => navigate('/payment')}
              >
              
              Continue to Payment

              

            </button>

          {/* FEATURES */}

          <div className="features">

            <div className="feature">
              <ShieldCheck size={28} />
              <p>Secure Checkout</p>
            </div>

            <div className="feature">
              <Truck size={28} />
              <p>Free Shipping</p>
            </div>

            <div className="feature">
              <RotateCcw size={28} />
              <p>Easy Returns</p>
            </div>

          </div>

        </div> 
        

      </div>

    </div>
  );
};

export default Checkout;