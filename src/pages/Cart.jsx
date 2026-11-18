import Navbar from '../components/Navbar';

function Cart({ cartItems, cartCount, onUpdateQuantity }) {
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
                <div>
                  <h3>{item.title}</h3>
                  <p>By {item.author}</p>
                  <span>{item.category}</span>
                </div>

                <div>
                  <strong>
                    Rs. {item.price.toLocaleString()}
                  </strong>
                  <p>Quantity: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default Cart;