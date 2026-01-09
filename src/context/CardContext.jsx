import { createContext, useState, useContext, useEffect } from "react";

const CardContext = createContext();

 const CardProvider = ({ children }) => {
  const [cart, setCart] = useState(()=>{
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, quantity: 1 }];  
    });
  };
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };
  return (
    <CardContext.Provider value={{ cart, setCart, addToCart ,removeFromCart, clearCart}}>
      {children}
    </CardContext.Provider>
  );
};

export default CardProvider;

export const useCard = () => {
  return useContext(CardContext);
};
