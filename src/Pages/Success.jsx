import React from "react";
import "../css/Success.css";
import { Check, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-overlay">
      <div className="success-card">

        <button className="close-btn" onClick={() => navigate("/")}>
          <X size={22} />
        </button>

        <div className="success-icon">
          <Check size={48} />
        </div>

        <h1>Thank You For Ordering!</h1>

        <p>Your order has been successfully placed.</p>

        <button
          className="continue-btn"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>

        <button
          className="track-btn"
          
        >
          Track My Order
        </button>

      </div>
    </div>
  );
};

export default OrderSuccess;