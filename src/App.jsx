
import { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Books from './pages/Books';
import Cart from './pages/Cart';

function App() {

  // Shared shopping cart
  const [cartItems, setCartItems] = useState([]);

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

  // Calculate total number of books
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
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
           />
  
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
