  import React from "react";
import { useProduct } from '../context/ProductContext'
import Product from './Product'
function ProductList() {
  const { products, loading, error } = useProduct()
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
    {products.map((product) => (
        <Product key={product.id} product={product} />
    ))}
  </div>
  );
}

export default ProductList;
