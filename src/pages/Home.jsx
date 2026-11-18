import { useState } from 'react'
import Navbar from '../components/Navbar'
import BookCard from '../components/BookCard'
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Sample book information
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
]


// Main application component
function Home({ cartCount, onAddToCart }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const section = document.querySelector(location.hash);

      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  
  const [search, setSearch] = useState('')

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  )

 
  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-label">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h1>
              Discover Stories.<br />
              <span>Explore New Worlds.</span>
            </h1>

            <p>
              Find your next favourite book from our collection
              of inspiring stories, knowledge and adventures.
            </p>

            <a href="#books" className="primary-button">
              Explore Books →
            </a>

            <div className="hero-stats">
              <div>
                <strong>500+</strong>
                <span>Books</span>
              </div>
              <div>
                <strong>50+</strong>
                <span>Authors</span>
              </div>
              <div>
                <strong>20+</strong>
                <span>Categories</span>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-circle">📚</div>
            <div className="floating-book">READ MORE<br />DREAM MORE</div>
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE COLLECTIONS</span>
              <h2>Browse Categories</h2>
            </div>
          </div>

          <div className="category-list">
            {['Fiction', 'Technology', 'Business', 'Science'].map(
              (category) => (
                <a href="#books" className="category-item" key={category}>
                  <span>📖</span>
                  <strong>{category}</strong>
                  <span className="category-arrow">→</span>
                </a>
              )
            )}
          </div>
        </section>

        <section className="featured-books" id="books">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Featured Books</h2>
              <p>Find something wonderful to read today.</p>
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
        </section>
      </main>

      <footer id="footer" className="footer">
        <h2>BookHaven 📚</h2>
        <p>Every book opens a new world.</p>
        <p>© 2026 BookHaven. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Home;