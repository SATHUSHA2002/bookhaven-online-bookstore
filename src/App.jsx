
import { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Books from './pages/Books';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

function App() {

  // Shared shopping cart
  const [cartItems, setCartItems] = useState(() => {
  try {
    const savedCart = localStorage.getItem('bookhaven-cart');
    const parsedCart = JSON.parse(savedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    return [];
  }
});
useEffect(() => {
  localStorage.setItem(
    'bookhaven-cart',
    JSON.stringify(cartItems)
  );
}, [cartItems]);
  // Add a book to the cart
  function handleAddToCart(book) {
    setCartItems((previousItems) => {

      const existingBook = previousItems.find(
        (item) => item.id === book.id
      );

      if (existingBook) {
        return previousItems.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...book, quantity: 1 }];
    });
  }
  // Update book quantity
function handleUpdateQuantity(bookId, change) {
  setCartItems((previousItems) =>
    previousItems.map((item) =>
      item.id === bookId
        ? {
            ...item,
            quantity: Math.max(1, item.quantity + change)
          }
        : item
    )
  );
}
// Remove a book from the cart
function handleRemoveFromCart(bookId) {
  setCartItems((previousItems) =>
    previousItems.filter((item) => item.id !== bookId)
  );
}
function handleClearCart() {
  setCartItems([]);
}
  // Calculate total number of books
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total cart price
const totalPrice = cartItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              cartCount={cartCount}
              onAddToCart={handleAddToCart}
            />
          }
        />

        <Route
          path="/books"
          element={
            <Books
              cartCount={cartCount}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              cartCount={cartCount}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
              totalPrice={totalPrice}
            />
          }
        />
       <Route
  path="/checkout"
  element={
    <Checkout
      cartCount={cartCount}
      cartItems={cartItems}
      totalPrice={totalPrice}
       onClearCart={handleClearCart}
    />
  }
/>
<Route
  path="/order-success"
  element={<OrderSuccess cartCount={cartCount} />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
