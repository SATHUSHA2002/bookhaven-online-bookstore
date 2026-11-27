import Navbar from '../components/Navbar';
import { useNavigate, useLocation } from 'react-router-dom';

function OrderSuccess({ cartCount }) {

  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="order-success-page">

        <div className="order-success-card">

          {order ? (
            <>
              <div className="success-icon">✓</div>

              <h1>Order Placed Successfully!</h1>

              <p>Thank you for shopping with BookHaven.</p>

              <div className="order-information">
                <p>Order ID: {order.id}</p>
                <p>Total Books: {order.cartCount}</p>
                <p>
                  Total Amount: Rs. {order.totalPrice.toLocaleString()}
                </p>
              </div>

              <p>This is a demonstration order.</p>
            </>
          ) : (
            <h2>No recent order found.</h2>
          )}

          <button
            className="checkout-button"
            onClick={() => navigate('/books')}
          >
            Continue Shopping →
          </button>

        </div>

      </main>
    </>
  );
}

export default OrderSuccess;