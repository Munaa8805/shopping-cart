import { createContext ,useState, useEffect, useContext} from 'react'


const ProductContext = createContext()


 const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch('/api/products')
        .then(response => response.json())
        .then(data => setProducts(data))
        .catch(error => setError(error))
        .finally(() => setLoading(false))
    }, [])

   
  return <ProductContext.Provider value={{ products, setProducts, loading, setLoading, error, setError }}>{children}</ProductContext.Provider>
}

export default ProductProvider

export const useProduct = () => {
    return useContext(ProductContext)
}