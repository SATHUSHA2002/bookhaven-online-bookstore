import { useState } from 'react'
import Navbar from '../components/Navbar'
import BookCard from '../components/BookCard'
import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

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
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = books.filter((book) => {

  const matchesSearch =
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === 'All' ||
    book.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
function handleCategoryClick(category) {
  setSelectedCategory(category);
  setSearch('');

  document.getElementById('books')?.scrollIntoView({
    behavior: 'smooth'
  });
}
 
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
  {['All', 'Fiction', 'Business', 'Self Development'].map(
    (category) => (
      <button
        type="button"
        className={`category-item ${
          selectedCategory === category ? 'active-category' : ''
        }`}
        key={category}
        onClick={() => handleCategoryClick(category)}
      >
        <span>
          {category === 'All' ? '📚' :
           category === 'Fiction' ? '📖' :
           category === 'Business' ? '💼' : '💡'}
        </span>

        <strong>
          {category === 'All' ? 'All Books' : category}
        </strong>

        <span className="category-arrow">→</span>
      </button>
    )
  )}
</div>
        </section>

        <section className="featured-books" id="books">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>
  {selectedCategory === 'All'
    ? 'Featured Books'
    : `${selectedCategory} Books`}
</h2>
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

  <div className="footer-content">

    {/* About Us */}
    <div className="footer-section" id="about">
      <h2>BookHaven 📚</h2>
      <p>
        BookHaven is an online bookstore designed for
        passionate readers. Discover inspiring stories,
        explore new ideas and find your next favourite book.
      </p>
      <p>Every book opens a new world.</p>
    </div>

    {/* Quick Links */}
    <div className="footer-section">
      <h3>Quick Links</h3>

      <Link to="/">Home</Link>
      <Link to="/books">All Books</Link>
      <Link to="/#categories">Categories</Link>
      <Link to="/cart">Shopping Cart</Link>
    </div>

    {/* Contact Us */}
    <div className="footer-section" id="contact">
      <h3>Contact Us</h3>

      <p>📍 Sri Lanka</p>
      <p>✉️ Email: Coming soon</p>
      <p>📞 Phone: Coming soon</p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 BookHaven. All rights reserved.</p>
    <p>Designed with ❤️ for book lovers.</p>
  </div>

</footer>
    </>
  )
}

export default Home;