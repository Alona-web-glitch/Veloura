import React, { useContext } from 'react'
import '../css/Product.css'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import ProductDetails from '../Components/ProductDetails'

const Product = () => {

  const { all_product } = useContext(ShopContext)

  const { id } = useParams()

  // const product = all_product.find((e) => e.id === Number(id))

  return (
    <>
    <ProductDetails/>
    </>
  )
}

export default Product