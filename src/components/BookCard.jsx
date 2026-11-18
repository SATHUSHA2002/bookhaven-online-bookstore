// Book card component
function BookCard({ book, onAddToCart }) {
  return (
    <div className="book-card">
      <div className={`book-cover ${book.color}`}>
        <span className="cover-symbol">{book.symbol}</span>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </div>

      <div className="book-info">
        <span className="book-category">{book.category}</span>
        <h3>{book.title}</h3>
        <p>By {book.author}</p>

        <div className="book-bottom">
          <strong>Rs. {book.price.toLocaleString()}</strong>
          <button onClick={() => onAddToCart(book)}>
            Add +
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard;