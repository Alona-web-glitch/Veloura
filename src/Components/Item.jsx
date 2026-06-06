import React, { useContext } from 'react'
import '../css/Item.css'
import { Link } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'

const Item = (props) => {

    const { addToCartWithNotification } = useContext(ShopContext)

    return (
        <div className="item">

            <Link to={`/product/${props.id}`}>
                <img src={props.image} alt="" />
            </Link>

            <p>{props.name}</p>

            <div className="item-price">
                <div className="price-new">
                    ₹{props.new_price}
                </div>

                <div className="price-old">
                    ₹{props.old_price}
                </div>
            </div>

        </div>
    )
}

export default Item