import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Checkout({ cartCount, cartItems, totalPrice,onClearCart }) {
    const navigate = useNavigate();
   function handlePlaceOrder(event) {
  event.preventDefault();

  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Create order information
  const order = {
    id: 'BH-' + Date.now(),
    cartCount: cartCount,
    totalPrice: totalPrice
  };

  // Clear shopping cart
  onClearCart();

  // Navigate to confirmation page
  navigate('/order-success', {
    state: { order },
    replace: true
  });
}
  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="checkout-page">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              COMPLETE YOUR PURCHASE
            </span>

            <h2>Checkout</h2>
          </div>
        </div>

        <form
  className="checkout-layout"
  onSubmit={handlePlaceOrder}
>
  <div className="checkout-form">

  <h3>Customer Details</h3>

  <div className="form-group">
    <label htmlFor="fullName">Full Name</label>
    <input
      type="text"
      id="fullName"
      name="fullName"
      placeholder="Enter your full name"
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="email">Email Address</label>
    <input
      type="email"
      id="email"
      name="email"
      placeholder="Enter your email address"
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="phone">Phone Number</label>
   <input
  type="tel"
  id="phone"
  name="phone"
  placeholder="07XXXXXXXX"
  pattern="07[0-9]{8}"
  title="Enter a valid 10-digit Sri Lankan mobile number"
  required
/>
  </div>
  <hr className="checkout-divider" />

<h3>Delivery Address</h3>

<div className="form-group">
  <label htmlFor="address">Street Address</label>
  <textarea
    id="address"
    name="address"
    placeholder="Enter your house number and street address"
    rows="3"
    required
  />
</div>

<div className="form-group">
  <label htmlFor="city">City</label>
  <input
    type="text"
    id="city"
    name="city"
    placeholder="Enter your city"
    required
  />
</div>

<div className="form-group">
  <label htmlFor="postalCode">Postal Code</label>
  <input
  type="text"
  id="postalCode"
  name="postalCode"
  placeholder="Enter your postal code"
  pattern="[0-9]{5}"
  title="Enter a 5-digit postal code"
  required
/>
</div>

<div className="form-group">
  <label htmlFor="country">Country</label>
  <input
    type="text"
    id="country"
    name="country"
    value="Sri Lanka"
    readOnly
  />
</div>
<hr className="checkout-divider" />

<h3>Payment Method</h3>

<div className="payment-options">

  <label className="payment-option">
    <input
      type="radio"
      name="paymentMethod"
      value="cash-on-delivery"
      defaultChecked
    />

    <div>
      <strong>Cash on Delivery</strong>
      <p>Pay when you receive your books.</p>
    </div>
  </label>

  <label className="payment-option">
    <input
      type="radio"
      name="paymentMethod"
      value="bank-transfer"
    />

    <div>
      <strong>Bank Transfer</strong>
      <p>Pay directly through your bank.</p>
    </div>
  </label>

</div>

</div>
{/* Checkout Order Summary */}

<div className="checkout-summary">

  <h3>Order Summary</h3>

  {cartItems.map((item) => (
    <div className="checkout-item" key={item.id}>

      <div>
        <h4>{item.title}</h4>
        <p>Quantity: {item.quantity}</p>
      </div>

      <strong>
        Rs. {(item.price * item.quantity).toLocaleString()}
      </strong>

    </div>
  ))}

  <hr className="checkout-divider" />

  <div className="checkout-total">
    <p>Total Books</p>
    <strong>{cartCount}</strong>
  </div>

  <div className="checkout-total final-total">
    <h3>Total Amount</h3>
    <h3>Rs. {totalPrice.toLocaleString()}</h3>
  </div>
<button
  type="submit"
  className="checkout-button"
  disabled={cartItems.length === 0}
>
  Place Order →
</button>
</div>
</form>
      </main>
    </>
  );
}

export default Checkout;