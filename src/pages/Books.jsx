
import { useState } from 'react';
import BookCard from '../components/BookCard';
import Navbar from '../components/Navbar';

// Book information
const books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 2500,
    category: 'Self Development',
    color: 'cover-blue',
    symbol: '✦'
  },
  {
    id: 2,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 1800,
    category: 'Fiction',
    color: 'cover-orange',
    symbol: '☀'
  },
  {
    id: 3,
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    price: 2200,
    category: 'Business',
    color: 'cover-green',
    symbol: '◆'
  },
  {
    id: 4,
    title: 'Think Like a Monk',
    author: 'Jay Shetty',
    price: 2000,
    category: 'Self Development',
    color: 'cover-purple',
    symbol: '✧'
  }
];

function Books({ cartCount, onAddToCart }) {
  const [search, setSearch] = useState('');

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <>
    <Navbar cartCount={cartCount} />

    <main className="featured-books">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR COLLECTION</span>
          <h2>All Books</h2>
          <p>Explore our collection and find your next favourite book.</p>
        </div>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search books or authors..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard
  key={book.id}
  book={book}
  onAddToCart={onAddToCart}
/>
          ))
        ) : (
          <p>No books found. Try another search.</p>
        )}
      </div>
    </main>
  </>
  );
}

export default Books;
