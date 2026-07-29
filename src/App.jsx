import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import WholesellerPanel from "./components/WholesellerPanel";
import products from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [notification, setNotification] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isWholesellerMode, setIsWholesellerMode] = useState(false);
  const [wholesellerBudget, setWholesellerBudget] = useState(5000);
  const [wholesellerDeals, setWholesellerDeals] = useState([]);
  const [wholesellerCart, setWholesellerCart] = useState([]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const addToCart = (product) => {
    let wasBulk = false;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        const newQty = existing.quantity + 1;
        if (newQty === 10) wasBulk = true;
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: newQty }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    if (wasBulk) {
      setNotification(`Bulk unlocked! 10% off on ${product.name} (10+ units)`);
    } else {
      setNotification(`${product.name} added to your bag!`);
    }
    setTimeout(() => setNotification(null), 2500);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const wholesellerSpent = wholesellerCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const wholesellerRemaining = wholesellerBudget - wholesellerSpent;

  const toggleWholesellerMode = () => {
    setIsWholesellerMode((prev) => !prev);
  };

  const addWholesellerDeal = (category, quantity) => {
    setWholesellerDeals((prev) => [...prev, { category, target: quantity }]);
  };

  const removeWholesellerDeal = (index) => {
    setWholesellerDeals((prev) => prev.filter((_, i) => i !== index));
  };

  const addToWholesellerCart = (product) => {
    const currentSpent = wholesellerCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    if (currentSpent + product.price > wholesellerBudget) {
      setNotification("Budget exceeded! Cannot add more items.");
      setTimeout(() => setNotification(null), 2500);
      return;
    }
    setWholesellerCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setNotification(`${product.name} added to wholeseller cart!`);
    setTimeout(() => setNotification(null), 2500);
  };

  const transferWholesellerToMainCart = () => {
    setCart((prev) => {
      let updated = [...prev];
      wholesellerCart.forEach((wsItem) => {
        const existing = updated.find((ci) => ci.id === wsItem.id);
        if (existing) {
          updated = updated.map((ci) =>
            ci.id === wsItem.id
              ? { ...ci, quantity: ci.quantity + wsItem.quantity }
              : ci
          );
        } else {
          updated.push({ ...wsItem });
        }
      });
      return updated;
    });
    setWholesellerCart([]);
    setNotification("Wholeseller items added to main cart!");
    setTimeout(() => setNotification(null), 2500);
  };

  const updateWholesellerQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      setWholesellerCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setWholesellerCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromWholesellerCart = (productId) => {
    setWholesellerCart((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <div className="app">
      {notification && <div className="notification">{notification}</div>}
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />
      <main className="main-content">
        {!isCartOpen && (
          <>
            <section className="hero-banner">
              <div className="hero-overlay">
                <div className="hero-content">
                  <span className="hero-tag">New Season Collection</span>
                  <h1>Find Your Perfect Look</h1>
                  <p>Premium human hair extensions, wigs, and closures crafted for every style. For women and men.</p>
                  <div className="hero-stats">
                    <div className="stat">
                      <strong>500+</strong>
                      <span>Products</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                      <strong>50K+</strong>
                      <span>Happy Customers</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                      <strong>4.9</strong>
                      <span>Average Rating</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="bulk-banner">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span>
                <strong>Bulk Orders:</strong> Order 10+ of any item and get an automatic 10% discount. Stackable with coupons!
              </span>
            </div>
            <div className="category-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    if (isWholesellerMode) setIsWholesellerMode(false);
                  }}
                >
                  {cat}
                </button>
              ))}
              <button
                className={`cat-btn wholeseller-btn ${isWholesellerMode ? "active" : ""}`}
                onClick={toggleWholesellerMode}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
                Wholeseller
              </button>
            </div>
            {isWholesellerMode && (
              <WholesellerPanel
                budget={wholesellerBudget}
                onBudgetChange={setWholesellerBudget}
                deals={wholesellerDeals}
                onAddDeal={addWholesellerDeal}
                onRemoveDeal={removeWholesellerDeal}
                wholesellerCart={wholesellerCart}
                spent={wholesellerSpent}
                remaining={wholesellerRemaining}
                onTransferToMainCart={transferWholesellerToMainCart}
                onUpdateQuantity={updateWholesellerQuantity}
                onRemoveItem={removeFromWholesellerCart}
                onClose={() => setIsWholesellerMode(false)}
              />
            )}
            
            <ProductList
              products={filteredProducts}
              onAddToCart={addToCart}
              isWholesellerMode={isWholesellerMode}
              onWholesellerAdd={addToWholesellerCart}
            />
          </>
        )}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">GLAM HAIR STUDIO</span>
            <p>Premium hair extensions and wigs for every occasion. Quality you can trust.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Shop</h4>
              <a href="#!">Hair Extensions</a>
              <a href="#!">Wigs</a>
              <a href="#!">Closures</a>
              <a href="#!">Accessories</a>
            </div>
            <div className="footer-col">
              <h4>Help</h4>
              <a href="#!">FAQ</a>
              <a href="#!">Shipping</a>
              <a href="#!">Returns</a>
              <a href="#!">Contact</a>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <a href="#!">Instagram</a>
              <a href="#!">TikTok</a>
              <a href="#!">YouTube</a>
              <a href="#!">Pinterest</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 REMY PUREHAIR. All rights reserved.</span>
        </div>
      </footer>
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={setAppliedCoupon}
      />
    </div>
  );
}

export default App;
