
import { Link } from 'react-router-dom';

// Navigation component
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">B</span>
        Book<span>Haven</span>
      </Link>

      <div className="nav-links">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  Home
</Link>
        <Link to="/books">Books</Link>
        <Link to="/#categories">Categories</Link>
        <Link to="/#footer">About</Link>
      </div>

      <Link to="/cart" className="cart-button">
  🛒 Cart ({cartCount})
</Link>
    </nav>
  );
}

export default Navbar;
