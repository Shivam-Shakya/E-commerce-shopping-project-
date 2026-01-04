import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (id, newQuantity) => {
    const quantity = parseInt(newQuantity);
    if (!isNaN(quantity) && quantity >= 0) {
      updateQuantity(id, quantity);
    }
  };

  const handleProceedToPayment = () => {
    // For now, just show an alert. In a real app, this would navigate to payment page
    alert('Proceeding to payment...');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1 className="cart-title">Your Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate('/')} style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>

      {/* Desktop Table View */}
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => {
            const mrp = parseFloat(item.mrp.replace(/[^\d.]/g, ''));
            const total = mrp * item.quantity;
            return (
              <tr key={item.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <img src={item.image} alt={item.about} className="cart-item-image" />
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{item.about}</div>
                      {item.size && <div style={{ fontSize: '0.9rem', color: '#666' }}>Size: {item.size}</div>}
                      {item.color && <div style={{ fontSize: '0.9rem', color: '#666' }}>Color: {item.color}</div>}
                    </div>
                  </div>
                </td>
                <td>{item.mrp}</td>
                <td>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="quantity-input"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                      min="1"
                    />
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>₹{total.toFixed(2)}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Mobile Card View */}
      <div className="cart-cards">
        {cartItems.map((item) => {
          const price = parseFloat(item.price.replace(/[^\d.]/g, ''));
          const total = price * item.quantity;
          return (
            <div key={item.id} className="cart-card">
              <img src={item.image} alt={item.about} className="cart-card-image" />
              <div className="cart-card-content">
                <div>
                  <div className="cart-card-title">{item.about}</div>
                  {item.size && <div style={{ fontSize: '0.9rem', color: '#666' }}>Size: {item.size}</div>}
                  {item.color && <div style={{ fontSize: '0.9rem', color: '#666' }}>Color: {item.color}</div>}
                  <div className="cart-card-price">{item.price}</div>
                </div>
                <div className="cart-card-controls">
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="quantity-input"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                      min="1"
                    />
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>₹{total.toFixed(2)}</div>
                  <button
                    className="delete-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total and Proceed Button */}
      <div className="cart-total">
        <div className="total-row">
          <span>Total ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
          <span className="total-price">₹{getTotalPrice().toFixed(2)}</span>
        </div>
        <button className="proceed-btn" onClick={handleProceedToPayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Cart;
