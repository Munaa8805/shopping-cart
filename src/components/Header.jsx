import React, { useState } from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { useCard } from '../context/CardContext'


function Header() {
    const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, removeFromCart, clearCart } = useCard();
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);




  return (
    <div className="flex items-center justify-between p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Shopping Cart</h1>
      <div className=" relative flex items-center gap-2">
       <button className="cursor-pointer" onClick={() => setIsCartOpen(!isCartOpen)}>
       <FaShoppingCart className="text-2xl text-gray-800" />
        {
            itemCount > 0 && (
                <span className="text-gray-800 absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">{itemCount}</span>
            )
        }
       </button>
       {isCartOpen && (
        <div className="absolute top-10 right-0 w-64 bg-gray-100 rounded-lg shadow-lg p-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Cart Items</h2>
          <ul className="max-h-60 overflow-y-auto divide-y divide-gray-200 flex flex-col gap-2">
            {cart.length === 0 ? (
              <li className=" text-gray-800">No items in cart</li>
            ) : (
              cart.map((item) => (
                <li key={item.id} className='flex justify-center py-2 items-center' >
                    <div className='flex  flex-col gap-2 justify-between w-full'>
                        <p className='text-gray-800 text-sm font-bold'>{item.name}</p>
                        <p className='text-gray-800 text-sm'>{item.quantity} x ${item.price} </p>
                    </div>
                  
                   
                  
                    <button className='bg-red-500 text-white px-2 py-1 rounded-md' onClick={() => removeFromCart(item.id)}>Remove</button>
                </li>
              ))
            )}
          </ul>
          {total > 0 && (
            <p className="text-gray-800 text-sm font-bold">Total: ${total}</p>
          )}
            {
                cart.length > 0 && (
                    <button className='bg-blue-500 w-full mt-4 text-white px-2 py-1 rounded-md' onClick={clearCart}>Clear Cart</button>
                )
            }
        </div>
       )}
      </div>
    </div>
  )
}

export default Header