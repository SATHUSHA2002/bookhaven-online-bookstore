import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Cart({
  cartItems,
  cartCount,
  onUpdateQuantity,
  onRemoveFromCart, totalPrice
}) {
  const navigate = useNavigate();
  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="cart-page">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR SHOPPING CART</span>
            <h2>My Cart 🛒</h2>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
            <p>Add some books and they will appear here.</p>
          </div>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-book-details">

  {/* Book cover */}
  <div className={`cart-book-cover ${item.color}`}>
    <span>{item.symbol}</span>
    <h4>{item.title}</h4>
  </div>

  {/* Book information */}
  <div className="cart-book-info">
    <h3>{item.title}</h3>
    <p>By {item.author}</p>
    <span>{item.category}</span>
  </div>

</div>

                <div>
                  <div className="cart-price">
  <p>
    Unit Price: Rs. {item.price.toLocaleString()}
  </p>

  <strong>
    Rs. {(item.price * item.quantity).toLocaleString()}
  </strong>
</div>

                  {/* Quantity controls */}
                  <div className="quantity-controls">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      disabled={item.quantity === 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* Remove book button */}
                  <button
                    className="remove-button"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
                       ))}

            {/* Cart summary */}
            <div className="cart-summary">
  <h3>Order Summary</h3>

  <p>Total Books: {cartCount}</p>

  <h2>Total Price: Rs. {totalPrice.toLocaleString()}</h2>

  <button
  className="checkout-button"
  onClick={() => navigate('/checkout')}
>
  Proceed to Checkout →
</button>
</div>
          </div>
        )}
      </main>
    </>
  );
}

export default Cart;