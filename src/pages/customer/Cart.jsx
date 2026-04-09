import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';
import { formatCurrency } from '../../utils/formatCurrency';
import '../../styles/cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showCheckoutConfirm, setShowCheckoutConfirm] = useState(false);
  const [removeItemId, setRemoveItemId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
    setRemoveItemId(null);
    setSuccessMessage('Item removed from cart');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity);
    } else {
      handleRemoveItem(itemId);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setShowCheckoutConfirm(true);
  };

  const proceedToCheckout = () => {
    setShowCheckoutConfirm(false);
    // Navigate to checkout page
    navigate('/checkout', { state: { cart, total: getTotal() } });
  };

  const handleClearCart = () => {
    clearCart();
    setShowClearConfirm(false);
    setSuccessMessage('Cart cleared');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart-page">
        <div className="empty-cart-container">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Shopping Cart is Empty</h2>
          <p>Add some beautiful tribal crafts to get started!</p>
          <Link to="/products">
            <Button variant="primary" className="btn-large">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const cartSubtotal = getTotal();
  const shippingCost = cartSubtotal > 1000 ? 0 : 100;
  const tax = cartSubtotal * 0.1;
  const cartTotal = cartSubtotal + shippingCost + tax;

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p className="item-count">{cart.length} item{cart.length !== 1 ? 's' : ''} in cart</p>
        </div>

        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage('')}
          />
        )}

        <div className="cart-content">
          <div className="cart-items-section">
            <h2>Cart Items</h2>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img
                      src={item.image || '/images/placeholder.png'}
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = '/images/placeholder.png';
                      }}
                    />
                  </div>

                  <div className="item-details">
                    <Link to={`/product/${item.id}`} className="item-name">
                      <h3>{item.name}</h3>
                    </Link>
                    <p className="item-sku">SKU: {item.id}</p>
                    <p className="item-price">₹{item.price}</p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => {
                        const newQty = parseInt(e.target.value) || 1;
                        handleQuantityChange(item.id, newQty);
                      }}
                      min="1"
                      className="qty-input"
                    />
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="item-total">
                    <p className="total-label">Total</p>
                    <p className="total-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => setRemoveItemId(item.id)}
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-actions-mobile">
              <Button
                variant="secondary"
                onClick={() => setShowClearConfirm(true)}
                className="btn-full"
              >
                Clear Cart
              </Button>
              <Link to="/products">
                <Button variant="secondary" className="btn-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>

          <div className="cart-summary-section">
            <div className="summary-card">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal ({cart.length} items)</span>
                <span className="summary-value">₹{cartSubtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span className="summary-value">
                  {shippingCost === 0 ? (
                    <span className="free-shipping">FREE</span>
                  ) : (
                    `₹${shippingCost}`
                  )}
                </span>
              </div>

              {shippingCost > 0 && (
                <p className="shipping-info">Free shipping on orders over ₹1,000</p>
              )}

              <div className="summary-row">
                <span>Tax (10%)</span>
                <span className="summary-value">₹{tax.toFixed(2)}</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span className="summary-value">₹{cartTotal.toFixed(2)}</span>
              </div>

              <Button
                variant="primary"
                onClick={handleCheckout}
                className="btn-checkout btn-full"
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="secondary"
                onClick={() => setShowClearConfirm(true)}
                className="btn-clear btn-full"
              >
                Clear Cart
              </Button>

              <Link to="/products">
                <Button variant="secondary" className="btn-continue btn-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Item Confirmation */}
      <Modal
        isOpen={removeItemId !== null}
        title="Remove Item"
        onClose={() => setRemoveItemId(null)}
        onConfirm={() => handleRemoveItem(removeItemId)}
        confirmText="Remove"
        cancelText="Keep It"
        size="small"
      >
        <p>Are you sure you want to remove this item from your cart?</p>
      </Modal>

      {/* Clear Cart Confirmation */}
      <Modal
        isOpen={showClearConfirm}
        title="Clear Cart"
        onClose={() => setShowClearConfirm(false)}
        onConfirm={handleClearCart}
        confirmText="Clear"
        cancelText="Cancel"
        size="small"
      >
        <p>Are you sure you want to clear your entire cart?</p>
      </Modal>

      {/* Checkout Confirmation */}
      <Modal
        isOpen={showCheckoutConfirm}
        title="Review Order"
        onClose={() => setShowCheckoutConfirm(false)}
        onConfirm={proceedToCheckout}
        confirmText="Proceed"
        cancelText="Back"
        size="small"
      >
        <p>You have {cart.length} item{cart.length !== 1 ? 's' : ''} totaling ₹{cartTotal.toFixed(2)}</p>
        <p>Click Proceed to continue with checkout.</p>
      </Modal>
    </div>
  );
}
