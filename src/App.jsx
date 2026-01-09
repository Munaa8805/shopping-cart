/**
 * Main App Component
 * Root component of the React application
 */

import ProductList from './components/ProductList.jsx'
import Header from './components/Header.jsx'
import { Fragment } from 'react'
function App() {
  
 
  return (
   <Fragment>
    <Header />
     <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 flex flex-col items-center justify-center p-4 gap-4 flex-wrap">
       <div className="flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Products Catalog
        </h1>
      </div>
    <ProductList /> 
    </div>
   </Fragment>
  )
}

export default App
