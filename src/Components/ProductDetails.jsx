import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import all_product from "../assets/all_product";
import "../css/ProductDetails.css";
import { ShopContext } from "../Context/ShopContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(ShopContext);

  const product = all_product.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState("M");
  const [showMsg, setShowMsg] = useState(false);

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const handleCart = () => {
    addToCart(product.id);
    setShowMsg(true);

    setTimeout(() => {
      setShowMsg(false);
    }, 3000);
  };

  return (
    <div className="product-page">
      <div className="product-container">
        <div className="product-left">
          <div className="thumbnail-column">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
          </div>

          <div className="main-image">
            <img src={product.image} alt="" />
          </div>
        </div>

        <div className="product-right">
          <h1>{product.name}</h1>

          <div className="rating">
            ⭐ ⭐ ⭐ ⭐ ☆ <span>(122)</span>
          </div>

          <div className="price-section">
            <span className="old-price">₹{product.old_price}</span>
            <span className="new-price">₹{product.new_price}</span>
          </div>

          <p className="description">
            Premium quality fashion wear designed for comfort and modern style.
          </p>

          <div className="size-section">
            <h3>Select Size</h3>

            <div className="sizes">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "active-size" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="cart-section">
            <button className="cart-btn" onClick={handleCart}>
              ADD TO CART
            </button>

            {showMsg && (
              <div className="cart-message">
                <span>✔ Added to cart</span>

                <button onClick={() => navigate("/cart")}>Go to Cart</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
