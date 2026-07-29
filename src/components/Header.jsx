import { useState } from "react";

function Header({ cartCount, onCartClick }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <div className="top-bar">
        <span>Free shipping on orders over $150</span>
      </div>
      <header className="header">
        <div className="header-inner">
          <div className="header-left">
            <div className="header-logo">
              <span className="logo-icon">&#9787;</span>
              <div className="logo-text-group">
                <span className="logo-main">REMY PUREHAIR</span>
                <span className="logo-sub">HAIR</span>
              </div>
            </div>
          </div>

          <div className="header-search">
            <input
              type="text"
              className="search-input"
              placeholder="Search for extensions, wigs, closures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>

          <div className="header-right">
            <div className="header-link">
              <span className="link-label">Welcome</span>
              <span className="link-value">Sign In</span>
            </div>
            <div className="header-divider"></div>
            <div className="header-link">
              <span className="link-label">Orders</span>
              <span className="link-value">& Returns</span>
            </div>
            <div className="header-divider"></div>
            <button className="header-cart" onClick={onCartClick}>
              <div className="cart-icon-wrap">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </div>
              <span className="cart-label">Cart</span>
            </button>
          </div>
        </div>

        <nav className="header-nav">
          <span className="nav-item active">All Products</span>
          <span className="nav-item">Hair Extensions</span>
          <span className="nav-item">Wigs</span>
          <span className="nav-item">Closures</span>
          <span className="nav-item">Accessories</span>
          <span className="nav-item sale">Sale</span>
        </nav>
      </header>
    </>
  );
}

export default Header;
