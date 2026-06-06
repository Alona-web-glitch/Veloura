import React, { useState, useContext } from "react";
import "../css/Payment.css";
import { CreditCard, Wallet } from "lucide-react";
import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom";

const PaymentMethod = () => {
  const navigate = useNavigate();

  const { all_product, cartItems, getTotalCartAmount, clearCart } =
    useContext(ShopContext);

  const shipping = 50;
  const discount = 100;

  const finalTotal = getTotalCartAmount() + shipping - discount;

  const [selectedMethod, setSelectedMethod] = useState("paypal");

  const [saveCard, setSaveCard] = useState(true);

  const [cardData, setCardData] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setCardData({
      ...cardData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ TOGGLE SELECT / DESELECT
  const handleToggle = (method) => {
    setSelectedMethod((prev) => (prev === method ? "" : method));
  };

  // ✅ FINAL PAYMENT
  const handleConfirmPayment = () => {
    clearCart();          // remove all cart items
    navigate("/success"); // go to success page
  };

  return (
    <div className="payment-page">
      <div className="payment-container">

        {/* LEFT */}
        <div className="payment-left">

          <h1>Payment Method</h1>

          {["paypal", "visa", "gpay", "cod"].map((method) => (
            <div
              key={method}
              className={`payment-option ${
                selectedMethod === method ? "active" : ""
              }`}
              onClick={() => handleToggle(method)}
            >
              <div className="left-option">
                <input
                  type="radio"
                  checked={selectedMethod === method}
                  readOnly
                />
                <p>{method.toUpperCase()}</p>
              </div>
            </div>
          ))}

          {/* CARD */}
          <div
            className={`card-section ${
              selectedMethod === "card" ? "active" : ""
            }`}
            onClick={() => handleToggle("card")}
          >
            <div className="left-option">
              <input
                type="radio"
                checked={selectedMethod === "card"}
                readOnly
              />
              <CreditCard size={18} />
              <p>Card Payment</p>
            </div>

            {/* STOP CLICK PROPAGATION */}
            {selectedMethod === "card" && (
              <div
                className="card-form"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  name="name"
                  placeholder="Card Holder Name"
                  value={cardData.name}
                  onChange={handleChange}
                />

                <input
                  name="number"
                  placeholder="Card Number"
                  value={cardData.number}
                  onChange={handleChange}
                />

                <div className="double-input">
                  <input
                    name="expiry"
                    placeholder="MM/YY"
                    value={cardData.expiry}
                    onChange={handleChange}
                  />
                  <input
                    name="cvv"
                    placeholder="CVV"
                    type="password"
                    value={cardData.cvv}
                    onChange={handleChange}
                  />
                </div>

                <div className="save-card">
                  <input
                    type="checkbox"
                    checked={saveCard}
                    onChange={() => setSaveCard(!saveCard)}
                  />
                  <p>Save card</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="payment-right">

          <h2>Order Summary</h2>

          {all_product.map((item) => {
            const qty = cartItems[item.id];

            if (qty > 0) {
              return (
                <div key={item.id} className="summary-product">
                </div>
              );
            }
            return null;
          })}

          <div className="price-details">
            <div className="price-row">
              <p>Subtotal</p>
              <span>₹{getTotalCartAmount()}</span>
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

          <div className="total-row">
            <h2>Total</h2>
            <h1>₹{finalTotal}</h1>
          </div>

          <button
            className="confirm-payment-btn"
            onClick={handleConfirmPayment}
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;