import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import '../css/Cart.css'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

    const navigate = useNavigate()

    const {
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
        setCartItems
    } = useContext(ShopContext)

    const removeAllFromCart = (id) => {
        setCartItems(prev => ({
            ...prev,
            [id]: 0
        }))
    }

    const getTotalAmount = () => {
        let total = 0

        all_product.forEach((item) => {
            const qty = cartItems[item.id]
            if (qty > 0) {
                total += item.new_price * qty
            }
        })

        return total
    }

    const isCartEmpty = Object.values(cartItems).every(qty => qty === 0)

    return (
        <div className="cart">

            <h1>Shopping Cart</h1>

            {isCartEmpty ? (
                <div className="empty-cart">
                    <h2>Your cart is empty 🛒</h2>
                    <p>Add some products to continue shopping</p>
                </div>
            ) : (
                <>
                    <div className="cart-items">

                        {all_product.map((item) => {

                            const qty = cartItems[item.id]

                            if (qty > 0) {
                                return (
                                    <div className="cart-item" key={item.id}>

                                        <button
                                            className="remove-icon"
                                            onClick={() => removeAllFromCart(item.id)}
                                        >
                                            ×
                                        </button>

                                        <img
                                            src={item.image}
                                            className="cart-item-image"
                                            alt=""
                                        />

                                        <div className="cart-item-details">
                                            <h3>{item.name}</h3>
                                            <p>₹{item.new_price}</p>
                                        </div>

                                        <div className="cart-quantity">

                                            <button onClick={() => removeFromCart(item.id)}>
                                                -
                                            </button>

                                            <span>{qty}</span>

                                            <button onClick={() => addToCart(item.id)}>
                                                +
                                            </button>

                                        </div>

                                        <p className="subtotal">
                                            ₹{item.new_price * qty}
                                        </p>

                                    </div>
                                )
                            }

                            return null
                        })}

                    </div>

                    <div className="cart-summary">
                        <h2>Total: ₹{getTotalAmount()}</h2>

                         <button
                            className="checkout-btn"
                            onClick={() => navigate('/checkout')}
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}

        </div>
    )
}

export default Cart