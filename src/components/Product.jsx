import React from 'react'
import { useCard } from '../context/CardContext'

function Product({ product }) {
  const { addToCart } = useCard();
  return (
  
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {product.name}
            </h2>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-gray-600 mb-4">Price: ${product.price}</p>
            <p className="text-gray-600 mb-4">Quantity: {product.quantity}</p>
            <p className="text-gray-600 mb-4">Category: {product.category}</p>
            <p className="text-gray-600 mb-4">Rating: {product.rating}</p>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <p>${product.price}</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
  )
}

export default Product