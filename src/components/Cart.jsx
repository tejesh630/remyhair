import { useState } from "react";
import { coupons } from "../data/products";

const BULK_THRESHOLD = 10;
const BULK_DISCOUNT = 10;

function Cart({ isOpen, onClose, cart, onUpdateQuantity, onRemove, appliedCoupon, onApplyCoupon }) {
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let bulkDiscountTotal = 0;
  const bulkItems = cart.filter((item) => item.quantity >= BULK_THRESHOLD);
  if (bulkItems.length > 0) {
    bulkDiscountTotal = bulkItems.reduce(
      (sum, item) => sum + item.price * item.quantity * (BULK_DISCOUNT / 100),
      0
    );
  }

  const afterBulk = subtotal - bulkDiscountTotal;

  let couponDiscount = 0;
  let couponLabel = "";
  if (appliedCoupon) {
    const coupon = coupons[appliedCoupon];
    if (coupon.type === "percent") {
      couponDiscount = afterBulk * (coupon.discount / 100);
      couponLabel = `${coupon.discount}% coupon`;
    } else if (coupon.type === "flat") {
      couponDiscount = coupon.discount;
      couponLabel = `$${coupon.discount} coupon`;
    } else if (coupon.type === "freeship") {
      couponLabel = "Free shipping coupon";
    }
  }

  const totalDiscount = bulkDiscountTotal + couponDiscount;
  const isFreeShipping =
    (appliedCoupon && coupons[appliedCoupon]?.type === "freeship") || subtotal > 150;
  const shipping = isFreeShipping ? 0 : subtotal > 0 ? 8.99 : 0;
  const tax = (afterBulk - couponDiscount) * 0.08;
  const total = Math.max(0, afterBulk - couponDiscount + shipping + tax);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (coupons[code]) {
      onApplyCoupon(code);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code");
    }
  };

  const handleRemoveCoupon = () => {
    onApplyCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Bag</h2>
          <button className="cart-close" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#ccc" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </div>
            <h3>Your bag is empty</h3>
            <p>Looks like you haven't added anything yet. Browse our collection to find your perfect look.</p>
            <button className="continue-btn" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-subtotal">
              <span>{itemCount} item{itemCount !== 1 ? "s" : ""} in your bag</span>
              <span className="subtotal-price">${subtotal.toFixed(2)}</span>
            </div>

            <div className="cart-items">
              {cart.map((item) => {
                const isBulk = item.quantity >= BULK_THRESHOLD;
                return (
                  <div key={item.id} className={`cart-item ${isBulk ? "bulk-item" : ""}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <div className="cart-item-tags">
                          <span className="cart-item-category">{item.category}</span>
                          {isBulk && <span className="bulk-tag">Bulk 10% Off</span>}
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => onRemove(item.id)}
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                      <h4 className="cart-item-name">{item.name}</h4>
                      {isBulk && (
                        <p className="bulk-info">
                          {item.quantity} x ${item.price.toFixed(2)} &mdash; 10% bulk discount applied
                        </p>
                      )}
                      <div className="cart-item-bottom">
                        <div className="quantity-controls">
                          <button
                            className="qty-btn"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          >
                            &minus;
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            className="qty-btn"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <div className="cart-item-pricing">
                          {isBulk && (
                            <span className="cart-item-original-price">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          )}
                          <span className="cart-item-price">
                            ${(isBulk ? item.price * item.quantity * 0.9 : item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="coupon-section">
              <h4>Have a coupon?</h4>
              <div className="coupon-input-group">
                <input
                  type="text"
                  className="coupon-input"
                  placeholder="Enter code"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setCouponError("");
                  }}
                />
                <button className="coupon-btn" onClick={handleApplyCoupon}>
                  Apply
                </button>
              </div>
              {couponError && <p className="coupon-error">{couponError}</p>}
              {appliedCoupon && (
                <div className="coupon-applied">
                  <span>&#10003; {appliedCoupon} &mdash; {coupons[appliedCoupon].description}</span>
                  <button className="coupon-remove" onClick={handleRemoveCoupon}>Remove</button>
                </div>
              )}
              <div className="coupon-hints">
                <p>Try: GLAM10, GLAM20, FLAT30, FREESHIP, NEWBIE</p>
              </div>
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {bulkDiscountTotal > 0 && (
                <div className="summary-row discount">
                  <span>Bulk Discount ({BULK_DISCOUNT}% on {bulkItems.length} item{bulkItems.length > 1 ? "s" : ""} &ge; {BULK_THRESHOLD} units)</span>
                  <span>&minus;${bulkDiscountTotal.toFixed(2)}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="summary-row discount">
                  <span>{couponLabel}</span>
                  <span>&minus;${couponDiscount.toFixed(2)}</span>
                </div>
              )}
              {totalDiscount > 0 && (
                <div className="summary-row total-savings">
                  <span>Total Savings</span>
                  <span>&minus;${totalDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="checkout-btn">
              Checkout &mdash; ${total.toFixed(2)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
