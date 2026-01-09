# Shopping Cart Application

A modern shopping cart application built with React, showcasing state management using React Context API. This project demonstrates a clean architecture with separation of concerns, reusable components, and efficient state management.

## 🚀 Features

- **Product Catalog**: Browse a curated list of products with detailed information
- **Shopping Cart**: Add/remove items with quantity management
- **Cart Persistence**: Cart data persists in localStorage
- **Real-time Updates**: Cart badge updates automatically
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **REST API Integration**: Fetches products from JSON Server API

## 🛠 Tech Stack

- **React 19.2.3** - UI library
- **Vite 7.3.1** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **React Icons 5.5.0** - Icon library
- **JSON Server** - Mock REST API server
- **React Context API** - State management

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Munaa8805/shopping-cart.git
   cd shopping-cart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server** (in a separate terminal)
   ```bash
   npm run json-server
   ```
   This will start the mock API server on `http://localhost:3001`

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build
- `npm run json-server` - Start the JSON Server API (port 3001)

## 📁 Project Structure

```
Context-API/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Header with cart icon and dropdown
│   │   ├── Product.jsx      # Individual product card component
│   │   └── ProductList.jsx  # Product list container
│   ├── context/             # React Context providers
│   │   ├── ProductContext.jsx  # Product data management
│   │   └── CardContext.jsx     # Shopping cart state management
│   ├── data/
│   │   └── db.json         # Mock database (JSON Server)
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles with Tailwind
├── images/                 # Product images
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies and scripts
```

## 🏗 Architecture

### Component Hierarchy

```
App
├── Header
│   └── Cart Dropdown
└── ProductList
    └── Product (multiple)
```

### Context Providers

The application uses two Context providers:

1. **ProductProvider** - Manages product data fetching and state
2. **CardProvider** - Manages shopping cart state and operations

Both providers are wrapped around the App component in `main.jsx`.

## 📚 Component Documentation

### Header Component

**Location:** `src/components/Header.jsx`

**Purpose:** Displays the application header with shopping cart icon and cart dropdown.

**Features:**
- Shopping cart icon with item count badge
- Toggleable cart dropdown
- Display cart items with quantities
- Remove item functionality
- Clear cart button
- Total price calculation

**Props:** None (uses Context)

**State:**
- `isCartOpen` - Controls cart dropdown visibility

**Context Usage:**
- `useCard()` - Accesses cart state and functions

---

### Product Component

**Location:** `src/components/Product.jsx`

**Purpose:** Displays individual product information and add-to-cart functionality.

**Props:**
- `product` (object) - Product data object

**Product Object Structure:**
```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,
  quantity: number,
  category: string,
  rating: number,
  image: string
}
```

**Context Usage:**
- `useCard()` - Accesses `addToCart` function

---

### ProductList Component

**Location:** `src/components/ProductList.jsx`

**Purpose:** Container component that fetches and displays all products.

**Props:** None (uses Context)

**Context Usage:**
- `useProduct()` - Accesses products, loading, and error states

**Features:**
- Loading state handling
- Error state handling
- Renders Product components for each product

---

## 🔄 Context API Documentation

### ProductContext

**Location:** `src/context/ProductContext.jsx`

**Purpose:** Manages product data fetching and state.

**Provider:** `ProductProvider`

**Hook:** `useProduct()`

**State:**
- `products` (array) - List of all products
- `loading` (boolean) - Loading state
- `error` (object|null) - Error state

**Methods:**
- `setProducts` - Update products array
- `setLoading` - Update loading state
- `setError` - Update error state

**API Endpoint:**
- Fetches from `/api/products` (proxied to `http://localhost:3001/products`)

**Usage Example:**
```javascript
import { useProduct } from './context/ProductContext'

function MyComponent() {
  const { products, loading, error } = useProduct()
  // Use products, loading, error
}
```

---

### CardContext

**Location:** `src/context/CardContext.jsx`

**Purpose:** Manages shopping cart state and operations with localStorage persistence.

**Provider:** `CardProvider`

**Hook:** `useCard()`

**State:**
- `cart` (array) - Array of cart items with quantities

**Cart Item Structure:**
```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,
  quantity: number,  // Added quantity in cart
  category: string,
  rating: number,
  image: string
}
```

**Methods:**
- `addToCart(product)` - Add product to cart or increment quantity
- `removeFromCart(id)` - Remove product from cart
- `clearCart()` - Remove all items from cart
- `setCart` - Direct cart state setter (use with caution)

**Persistence:**
- Cart is automatically saved to `localStorage` on changes
- Cart is restored from `localStorage` on page load

**Usage Example:**
```javascript
import { useCard } from './context/CardContext'

function MyComponent() {
  const { cart, addToCart, removeFromCart, clearCart } = useCard()
  
  // Add product to cart
  addToCart(product)
  
  // Remove product
  removeFromCart(productId)
  
  // Clear entire cart
  clearCart()
}
```

---

## 🌐 API Documentation

### JSON Server API

The application uses JSON Server as a mock REST API server.

**Base URL:** `http://localhost:3001`

**Endpoints:**

#### GET /products
Returns all products.

**Response:**
```json
{
  "products": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "description": "Noise-cancelling headphones...",
      "price": 59.99,
      "quantity": 25,
      "category": "Audio",
      "rating": 4.5,
      "image": "images/product-1.png"
    }
  ]
}
```

**Proxy Configuration:**
The Vite dev server proxies `/api/*` requests to `http://localhost:3001/*` as configured in `vite.config.js`.

---

## 🎨 Styling

The application uses **Tailwind CSS v4** with the Vite plugin for optimal performance.

**Configuration:**
- Tailwind is imported in `src/index.css` using `@import "tailwindcss"`
- Configured via `@tailwindcss/vite` plugin in `vite.config.js`

**Design Approach:**
- Mobile-first responsive design
- Utility-first CSS classes
- Gradient backgrounds
- Card-based layouts
- Modern UI with shadows and rounded corners

---

## 🔒 State Management

The application uses **React Context API** for state management, following the project's architecture rules:

- **Global State**: React Context API (no external state management libraries)
- **Local State**: useState, useReducer for component-level state
- **Context Providers**: Isolated and documented contexts
- **No Prop Drilling**: Context eliminates prop drilling beyond 2 levels

### State Flow

1. **Product Data Flow:**
   ```
   ProductContext → ProductList → Product
   ```

2. **Cart Data Flow:**
   ```
   CardContext → Header (cart display)
   CardContext → Product (add to cart)
   ```

---

## 🚦 Getting Started Guide

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start JSON Server** (Terminal 1):
   ```bash
   npm run json-server
   ```

3. **Start Dev Server** (Terminal 2):
   ```bash
   npm run dev
   ```

4. **Open Browser:**
   Navigate to `http://localhost:5173`

5. **Use the Application:**
   - Browse products in the catalog
   - Click "Add to Cart" on any product
   - Click the cart icon to view cart items
   - Remove items or clear the entire cart
   - Cart persists across page refreshes

---

## 📝 Code Structure Guidelines

This project follows strict architectural rules:

- **Components**: Reusable UI components, no API calls, no navigation logic
- **Context**: React Context for global state, fully documented
- **State Management**: Context API only, no external libraries
- **Styling**: Tailwind CSS utility classes
- **Comments**: All components include purpose comments
- **Error Handling**: Proper loading and error states

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

ISC License

---

## 👤 Author

**Munaa8805**

- GitHub: [@Munaa8805](https://github.com/Munaa8805)

---

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite for the blazing-fast build tool
- Tailwind CSS for the utility-first CSS framework
- JSON Server for the mock API solution
